import { BUILD_NUMBER } from '../buildInfo';

/**
 * Resolves public asset paths cleanly across Vite dev server (`http://`),
 * HTTPS subpath hosting, Electron custom protocol (`app://`), and Electron
 * `file:///.../dist/index.html` hosting without breaking relative base URLs.
 * Appends a per-build cache-buster query param on live HTTP(S) hosting so Firefox
 * never serves stale audio/model/texture files after a new deploy.
 */
export function resolveAssetUrl(assetPath: string, baseOverride?: string): string {
  if (!assetPath) return assetPath;
  if (/^(?:https?:|data:|blob:|app:|file:)/i.test(assetPath)) return assetPath;
  const clean = assetPath.replace(/^(?:\.\/)+/, '').replace(/^\/+/, '');
  const base =
    typeof baseOverride === 'string'
      ? baseOverride
      : typeof import.meta !== 'undefined' &&
          typeof (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL === 'string'
        ? (import.meta as unknown as { env: { BASE_URL: string } }).env.BASE_URL
        : './';
  let resolved = base === './' || base === '' ? `./${clean}` : base.endsWith('/') ? `${base}${clean}` : `${base}/${clean}`;
  const isLiveHttp =
    !baseOverride &&
    typeof window !== 'undefined' &&
    /^https?:$/i.test(window.location?.protocol ?? '') &&
    typeof navigator !== 'undefined' &&
    !/jsdom/i.test(navigator.userAgent ?? '');
  if (isLiveHttp && !resolved.includes('?')) {
    resolved = `${resolved}?b=${BUILD_NUMBER}`;
  }
  return resolved;
}
