/**
 * Tag-safe text & HTML filter for the "Remove chicken references" accessibility/preference setting.
 * Replaces poultry/chicken terminology and the drumstick emoji with tofu equivalents
 * without mutating HTML tag names, attributes, data-action hooks, CSS classes, or save keys.
 */

const SETTINGS_PRESERVE_TOKEN = '__KEEP_CHICKEN_SETTING_LABEL__';

function preserveCase(match: string, replacement: string): string {
  if (match === match.toUpperCase()) return replacement.toUpperCase();
  if (match[0] && match[0] === match[0].toUpperCase()) {
    return replacement[0].toUpperCase() + replacement.slice(1);
  }
  return replacement;
}

const TOFU_RULES: [RegExp, string][] = [
  [/🍗/g, '🌱'],
  [/#chickens\b/gi, '#tofu'],
  [/\bunfeathered\s+chickens?\b/gi, 'firm-pressed tofu'],
  [/\braw\s+chickens?\b/gi, 'firm tofu'],
  [/\bchickens\b/gi, 'tofu blocks'],
  [/\bchicken\b/gi, 'tofu'],
  [/\bpoultry\b/gi, 'tofu'],
  [/\bdrumsticks\b/gi, 'tofu blocks'],
  [/\bdrumstick\b/gi, 'tofu block'],
  [/\brotisserie\b/gi, 'smoked-tofu'],
  [/\bclucking\b/gi, 'sizzling'],
  [/\bcluck\b/gi, 'sizzle'],
  [/\brooster\b/gi, 'tofu-press'],
  [/\bhens\b/gi, 'tofu slabs'],
  [/\bhen\b/gi, 'tofu slab']
];

export function applyTofuText(text: string, enabled: boolean): string {
  if (!enabled || !text) return text;
  let out = text;
  for (let i = 0; i < TOFU_RULES.length; i++) {
    const [pattern, repl] = TOFU_RULES[i];
    out = out.replace(pattern, (m) => (repl === '🌱' || repl.startsWith('#') ? repl : preserveCase(m, repl)));
  }
  return out;
}

export function applyTofuHtml(html: string, enabled: boolean): string {
  if (!enabled || !html) return html;
  // Preserve the Settings toggle label itself so the user can always find & revert the option.
  const shielded = html.replace(/Remove chicken references/g, SETTINGS_PRESERVE_TOKEN);
  const transformed = shielded.replace(/<[^>]*>|([^<]+)/g, (match, textNode?: string) => {
    if (textNode === undefined) return match;
    return applyTofuText(textNode, true);
  });
  return transformed.replace(new RegExp(SETTINGS_PRESERVE_TOKEN, 'g'), 'Remove chicken references');
}
