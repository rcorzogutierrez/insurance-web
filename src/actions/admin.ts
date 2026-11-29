// Acciones del panel de promociones (/admin). Todas exigen el login de Cloudflare Access.
import { defineAction, ActionError, type ActionAPIContext } from 'astro:actions';
import { z } from 'astro/zod';
import { adminEmail } from '../lib/access';
import { loadPromos, savePromos, slugify, type Promo } from '../lib/promos';
import { services } from '../i18n/services';

async function requireAdmin(ctx: ActionAPIContext) {
  const who = await adminEmail(ctx.request);
  if (!who) throw new ActionError({ code: 'UNAUTHORIZED', message: 'login' });
  return who;
}

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const serviceIds = services.map((s) => s.id) as [string, ...string[]];

const promoInput = z
  .object({
    id: z.string().max(40).optional(),
    textEs: z.string().trim().min(3).max(160),
    ctaEs: z.string().trim().min(2).max(30),
    textEn: z.string().trim().max(160).optional(),
    ctaEn: z.string().trim().max(30).optional(),
    start: date,
    end: date,
    target: z.enum(['agenda', 'enrollment', 'service']),
    interest: z.union([z.enum(serviceIds), z.literal('')]).optional(),
    campaign: z.string().trim().max(60).optional(),
    paused: z.boolean().optional()
  })
  .refine((d) => d.end >= d.start, { path: ['end'], message: 'dates' })
  .refine((d) => d.target !== 'service' || Boolean(d.interest), { path: ['interest'], message: 'service' });

export const admin = {
  save: defineAction({
    accept: 'form',
    input: promoInput,
    handler: async (input, ctx) => {
      await requireAdmin(ctx);
      const list = await loadPromos();
      const id = input.id || crypto.randomUUID().slice(0, 8);
      const promo: Promo = {
        id,
        campaign: slugify(input.campaign || input.textEs) || id,
        start: input.start,
        end: input.end,
        paused: Boolean(input.paused),
        target: input.target,
        interest: input.interest ?? '',
        es: { text: input.textEs, cta: input.ctaEs },
        en: { text: input.textEn ?? '', cta: input.ctaEn || 'Book a call' },
        updatedAt: new Date().toISOString()
      };
      const i = list.findIndex((p) => p.id === id);
      if (i >= 0) list[i] = promo; else list.push(promo);
      await savePromos(list);
      return { id, saved: true as const };
    }
  }),

  toggle: defineAction({
    accept: 'form',
    input: z.object({ id: z.string().max(40) }),
    handler: async ({ id }, ctx) => {
      await requireAdmin(ctx);
      const list = await loadPromos();
      const p = list.find((x) => x.id === id);
      if (!p) throw new ActionError({ code: 'NOT_FOUND', message: 'promo' });
      p.paused = !p.paused;
      p.updatedAt = new Date().toISOString();
      await savePromos(list);
      return { id, paused: p.paused };
    }
  }),

  remove: defineAction({
    accept: 'form',
    input: z.object({ id: z.string().max(40) }),
    handler: async ({ id }, ctx) => {
      await requireAdmin(ctx);
      const list = await loadPromos();
      await savePromos(list.filter((p) => p.id !== id));
      return { id, removed: true as const };
    }
  })
};
