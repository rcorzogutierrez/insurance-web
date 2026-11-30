import { defineAction, ActionError } from 'astro:actions';
import { z } from 'astro/zod';
import { CRM_INTAKE_TOKEN, TURNSTILE_SECRET } from 'astro:env/server';
import { admin } from './admin';

const CRM_INTAKE_URL = 'https://crm-lead-follow-up.web.app/api/intake';
const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const MIN_FILL_MS = 3000;

// Texto opcional: recortado, con el máximo del contrato del CRM.
const text = (max: number) => z.string().trim().max(max).optional();

const leadInput = z
  .object({
    name: z.string().trim().min(2).max(120),
    email: text(160).refine((v) => !v || z.email().safeParse(v).success, { message: 'email' }),
    phone: text(40),
    company: text(120),
    interest: text(120),
    message: text(2000),
    preferredDay: text(60),
    preferredTime: text(20),
    lang: z.enum(['es', 'en']).optional(),
    submissionId: text(64),
    startedAt: text(20),
    // Campo trampa: los humanos no lo ven.
    hp_b7: z.string().optional(),
    'cf-turnstile-response': z.string().max(2048).optional()
  })
  .refine((d) => Boolean(d.email || d.phone), { path: ['phone'], message: 'contact' });

/** Envío que no se manda al CRM (bot). Responde éxito para no darle pistas. */
const silentOk = () => ({ ok: true as const });

async function verifyTurnstile(token: string | undefined, ip: string | undefined) {
  if (!token) return false;
  const body = new URLSearchParams({ secret: TURNSTILE_SECRET, response: token });
  if (ip) body.set('remoteip', ip);
  try {
    const res = await fetch(TURNSTILE_VERIFY_URL, { method: 'POST', body, signal: AbortSignal.timeout(8000) });
    const data = (await res.json()) as { success?: boolean; 'error-codes'?: string[] };
    if (!data.success) console.warn('Turnstile rechazado', data['error-codes']);
    return data.success === true;
  } catch (err) {
    console.error('Turnstile no respondió', err);
    return false;
  }
}

/** Página de origen (sin query) y UTM, leídos del referer. */
function originFromReferer(referer: string | null, fallback: URL) {
  let url: URL;
  try {
    url = new URL(referer ?? '');
  } catch {
    url = fallback;
  }
  const q = url.searchParams;
  const pick = (k: string) => q.get(k)?.slice(0, 100) || undefined;
  return {
    page: `${url.origin}${url.pathname}`.slice(0, 300),
    utmSource: pick('utm_source'),
    utmMedium: pick('utm_medium'),
    utmCampaign: pick('utm_campaign')
  };
}

const LABELS = {
  es: { when: 'Cita preferida', lang: 'Idioma de preferencia', langName: 'Español' },
  en: { when: 'Preferred appointment', lang: 'Preferred language', langName: 'English' }
} as const;

export const server = {
  admin,
  lead: defineAction({
    accept: 'form',
    input: leadInput,
    handler: async (input, ctx) => {
      // 1. Antispam barato primero
      // (Se anota en los logs del Worker para poder revisar envíos que no llegan al CRM.)
      if (input.hp_b7) { console.warn('Envío descartado: campo trampa lleno', input.submissionId); return silentOk(); }
      const started = Number(input.startedAt);
      if (started && Date.now() - started < MIN_FILL_MS) { console.warn('Envío descartado: demasiado rápido', input.submissionId); return silentOk(); }

      let ip: string | undefined;
      try { ip = ctx.clientAddress; } catch { ip = ctx.request.headers.get('cf-connecting-ip') ?? undefined; }
      if (!(await verifyTurnstile(input['cf-turnstile-response'], ip))) {
        throw new ActionError({ code: 'FORBIDDEN', message: 'verification' });
      }

      // 2. Cuerpo según el contrato del CRM
      const lang = input.lang ?? 'es';
      const l = LABELS[lang];
      const notes: string[] = [];
      if (input.preferredDay || input.preferredTime) {
        notes.push(`${l.when}: ${[input.preferredDay, input.preferredTime].filter(Boolean).join(' · ')}`);
      }
      notes.push(`${l.lang}: ${l.langName}`);
      if (input.message) notes.push('', input.message);

      const payload: Record<string, string> = {
        name: input.name,
        submissionId: input.submissionId || crypto.randomUUID(),
        message: notes.join('\n').slice(0, 2000),
        ...originFromReferer(ctx.request.headers.get('referer'), ctx.url)
      };
      for (const k of ['email', 'phone', 'company', 'interest'] as const) {
        if (input[k]) payload[k] = input[k]!;
      }
      for (const k of Object.keys(payload)) if (!payload[k]) delete payload[k];

      // 3. Envío al CRM (solo desde el servidor)
      let res: Response;
      try {
        res = await fetch(CRM_INTAKE_URL, {
          method: 'POST',
          headers: { 'content-type': 'application/json', authorization: `Bearer ${CRM_INTAKE_TOKEN}` },
          body: JSON.stringify(payload),
          signal: AbortSignal.timeout(10000)
        });
      } catch (err) {
        console.error('CRM intake sin respuesta', err);
        throw new ActionError({ code: 'SERVICE_UNAVAILABLE', message: 'crm' });
      }

      if (res.status === 200 || res.status === 201) {
        console.log(`CRM intake ${res.status}`, payload.submissionId, payload.page);
        return { ok: true as const, duplicate: res.status === 200 };
      }
      const detail = await res.text().catch(() => '');
      console.error(`CRM intake respondió ${res.status}`, detail.slice(0, 500));
      throw new ActionError({ code: res.status === 400 ? 'BAD_REQUEST' : 'SERVICE_UNAVAILABLE', message: 'crm' });
    }
  })
};
