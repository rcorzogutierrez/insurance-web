// Verifica que la petición viene de Cloudflare Access (login de /admin).
// Cloudflare Access pone un JWT firmado en la cabecera Cf-Access-Jwt-Assertion;
// aquí comprobamos firma, audiencia y emisor. Sin eso, nadie puede tocar las promociones,
// aunque entre por la dirección workers.dev que Access no protege.
import { env } from 'cloudflare:workers';
import { createRemoteJWKSet, jwtVerify } from 'jose';

type AccessEnv = { CF_ACCESS_TEAM_DOMAIN?: string; CF_ACCESS_AUD?: string };

let jwks: ReturnType<typeof createRemoteJWKSet> | null = null;
let jwksTeam = '';

export async function adminEmail(request: Request): Promise<string | null> {
  // En desarrollo local (astro dev) no hay Access
  if (import.meta.env.DEV) return 'dev@localhost';

  const { CF_ACCESS_TEAM_DOMAIN: team = '', CF_ACCESS_AUD: aud = '' } = env as unknown as AccessEnv;
  if (!team || !aud) return null;

  const token =
    request.headers.get('cf-access-jwt-assertion') ??
    request.headers.get('cookie')?.match(/(?:^|;\s*)CF_Authorization=([^;]+)/)?.[1] ??
    null;
  if (!token) return null;

  const issuer = `https://${team.replace(/^https?:\/\//, '').replace(/\/$/, '')}`;
  if (!jwks || jwksTeam !== issuer) {
    jwks = createRemoteJWKSet(new URL(`${issuer}/cdn-cgi/access/certs`));
    jwksTeam = issuer;
  }
  try {
    const { payload } = await jwtVerify(token, jwks, { issuer, audience: aud });
    return typeof payload.email === 'string' ? payload.email : 'admin';
  } catch (err) {
    console.warn('JWT de Access inválido', (err as Error).message);
    return null;
  }
}
