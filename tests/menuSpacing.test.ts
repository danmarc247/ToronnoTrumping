// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
// @ts-expect-error Node types are not installed for the browser project.
import { readFileSync } from 'node:fs';
const css = readFileSync('src/styles.css', 'utf8');

function menuAt(width: number, height: number) {
  const style = document.createElement('style');
  document.head.replaceChildren(style);
  style.textContent = css;
  // jsdom has no layout engine. Apply matching max-size media rules in source order.
  style.textContent = Array.from(style.sheet!.cssRules, rule => {
    if (!(rule instanceof CSSMediaRule)) return rule.cssText;
    const matches = Array.from(rule.media).some(condition => {
      const match = condition.match(/^\(max-(width|height):\s*(\d+)px\)$/);
      return match && (match[1] === 'width' ? width : height) <= Number(match[2]);
    });
    return matches ? Array.from(rule.cssRules, child => child.cssText).join('\n') : '';
  }).join('\n');
  document.body.innerHTML = `
    <div class="modal-box steady-shop-modal">
      <div class="modal-body"><div class="tabs-row"></div><div class="tab-panel-animated">
        <div class="item-card"><p>Book</p><p>Price</p></div>
      </div></div>
    </div>
    <div class="modal-box map-modal-wide"><div class="modal-body"></div></div>`;
  return (selector: string) => getComputedStyle(document.querySelector(selector)!);
}

describe('menu spacing', () => {
  it('keeps desktop tabs fixed and removes stacked paragraph margins at card edges', () => {
    const read = menuAt(1280, 800);
    expect(read('.steady-shop-modal .modal-body').display).toBe('flex');
    expect(read('.tab-panel-animated').overflowY).toBe('auto');
    expect(read('p:first-child').marginTop).toBe('0px');
    expect(read('p:last-child').marginBottom).toBe('0px');
  });

  it.each([[360, 740], [800, 390]])('keeps shop and map content scrollable at %ix%i', (width, height) => {
    const read = menuAt(width, height);
    expect(read('.steady-shop-modal .modal-body').display).toBe('block');
    expect(read('.steady-shop-modal .modal-body').overflowY).toBe('auto');
    expect(read('.map-modal-wide .modal-body').overflowY).toBe('auto');
  });
});
