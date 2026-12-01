// Acciones del panel de promociones (/admin). Todas exigen el login de Cloudflare Access.
import { defineAction, ActionError, type ActionAPIContext } from 'astro:actions';
import { z } from 'astro/zod';
import { adminEmail } from '../lib/access';
import {
  loadPromos, savePromos, slugify, putImage, deleteImage,
  IMAGE_TYPES, IMAGE_MAX_BYTES, type Promo
} from '../lib/promos';

/** Comprueba por los primeros bytes que el archivo es de verdad JPG, PNG o WebP. */
async function isRealImage(file: File) {
  const b = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const jpg = b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
  const png = b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47;
  const webp = b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50;
  return jpg || png || webp;
}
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
    paused: z.boolean().optional(),
    image: z.instanceof(File).optional(),
    imgW: z.coerce.number().int().min(1).max(10000).optional(),
    imgH: z.coerce.number().int().min(1).max(10000).optional(),
    altEs: z.string().trim().max(160).optional(),
    altEn: z.string().trim().max(160).optional(),
    removeImage: z.boolean().optional(),
    imageEn: z.instanceof(File).optional(),
    imageSm: z.instanceof(File).optional(),
    imageSmEn: z.instanceof(File).optional(),
    imgWEn: z.coerce.number().int().min(1).max(10000).optional(),
    imgHEn: z.coerce.number().int().min(1).max(10000).optional(),
    removeImageEn: z.boolean().optional()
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
      const prev = list.find((p) => p.id === id);

      // Banners (uno por idioma): nuevo archivo, quitar el actual, o dejarlo como está
      async function check(file: File) {
        if (!(IMAGE_TYPES as readonly string[]).includes(file.type) || !(await isRealImage(file))) {
          throw new ActionError({ code: 'BAD_REQUEST', message: 'image-type' });
        }
        if (file.size > IMAGE_MAX_BYTES) throw new ActionError({ code: 'BAD_REQUEST', message: 'image-size' });
      }
      async function handle<T extends { key: string; keySm?: string }>(
        prevImg: T | undefined, upload: File | undefined, small: File | undefined, remove: boolean | undefined, tag: string
      ): Promise<{ key: string; keySm?: string } | null | undefined> {
        const file = upload && upload.size > 0 ? upload : null;
        const sm = small && small.size > 0 ? small : null;
        const drop = async () => { if (prevImg) { await deleteImage(prevImg.key); if (prevImg.keySm) await deleteImage(prevImg.keySm); } };
        if (file) {
          await check(file);
          if (sm) await check(sm);
          const stamp = Date.now();
          const key = `img-${id}${tag}-${stamp}`;
          await putImage(key, file);
          let keySm: string | undefined;
          if (sm) { keySm = `img-${id}${tag}-sm-${stamp}`; await putImage(keySm, sm); }
          await drop();
          return { key, ...(keySm ? { keySm } : {}) };
        }
        if (remove && prevImg) { await drop(); return null; }
        return undefined; // sin cambios
      }

      const esRes = await handle(prev?.image, input.image, input.imageSm, input.removeImage, '');
      let image: Promo['image'] =
        esRes === null ? undefined
        : esRes ? { ...esRes, width: input.imgW, height: input.imgH, altEs: '', altEn: '' }
        : prev?.image;
      if (image) image = { ...image, altEs: input.altEs ?? '', altEn: '' };

      const enRes = await handle(prev?.imageEn, input.imageEn, input.imageSmEn, input.removeImageEn, '-en');
      let imageEn: Promo['imageEn'] =
        enRes === null ? undefined
        : enRes ? { ...enRes, width: input.imgWEn, height: input.imgHEn, alt: '' }
        : prev?.imageEn;
      if (imageEn) imageEn = { ...imageEn, alt: input.altEn ?? '' };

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
        ...(image ? { image } : {}),
        ...(imageEn ? { imageEn } : {}),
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
      const gone = list.find((p) => p.id === id);
      await savePromos(list.filter((p) => p.id !== id));
      for (const img of [gone?.image, gone?.imageEn]) {
        if (img) { await deleteImage(img.key); if (img.keySm) await deleteImage(img.keySm); }
      }
      return { id, removed: true as const };
    }
  })
};
