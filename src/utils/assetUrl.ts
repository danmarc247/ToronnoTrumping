/**
 * Resolves public asset paths cleanly across Vite dev server (`http://`),
 * HTTPS subpath hosting, Electron custom protocol (`app://`), and Electron
 * `file:///.../dist/index.html` hosting without breaking relative base URLs.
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
  if (base === './' || base === '') {
    return `./${clean}`;
  }
  return base.endsWith('/') ? `${base}${clean}` : `${base}/${clean}`;
}
