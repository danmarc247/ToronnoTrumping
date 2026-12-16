import { leaveButton } from './modalClose';

type Turn = {
  title:string; subtitle:string; accent:string; speaker:string; line:string;
  step:number; total:number; actions:string; topics?:string; notice?:string; notes?:string;
  panelClass?:string;
};

// Dialogue copy comes from the local encounter catalogues. Stage directions
// share the speaker card but never get quotation marks or a synthetic voice.
export function renderTurn(t:Turn) {
  const stage=t.speaker==='Dogs'||t.speaker==='Guitar';
  const color=t.speaker==='Dillon'?'var(--gold)':t.accent;
  const text=t.line.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  return `<div class="dialog-bottom-backdrop pointer-auto"><section class="dialog-bottom-box" role="dialog" style="border-color:${t.accent}">
    <div class="modal-header"><div><div class="modal-title" style="color:${t.accent}">${t.title}</div>
      <div class="modal-subtitle">${t.subtitle}</div></div>${leaveButton}</div>
    <div class="modal-body conversation-panel${t.panelClass?' '+t.panelClass:''}">
      <div class="rpg-dialog-card" style="border-left-color:${color}">
        <div class="rpg-speaker-name" style="color:${color}"><span>${t.speaker}</span><span>${t.step+1} / ${t.total}</span></div>
        <div class="rpg-dialog-line">${stage?`<em>${text}</em>`:`“${text}”`}</div>
      </div>
      ${t.notes ?? ''}
      ${t.notice?`<div class="shop-notice" role="status">${t.notice}</div>`:''}
      <div class="dialog-actions-primary">${t.actions}<button class="btn-secondary dialog-leave-btn" data-action="close-modal">Leave</button></div>
      ${t.topics?`<details class="dialog-submenu"><summary class="dialog-submenu-summary">Other topics (${t.topics.match(/<button/g)?.length})</summary>
        <div class="dialog-submenu-body"><div class="dialog-submenu-btns">${t.topics}</div></div></details>`:''}
    </div></section></div>`;
}
