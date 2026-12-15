import type {ZenMaster} from '../data/zenMasters';

// Each argument is cut off on its own beat. The choice at beat four
// inserts a sixth exchange before Dillon picks up the thread again.
export const choiceBeat=4;
export function zenDialogue(master:ZenMaster,step:number,choice:number|undefined){
  const turns=master.turns.slice();
  if(choice!==undefined) turns.splice(choiceBeat/2,0,master.choices[choice]);
  const lines=[master.greeting,...turns.flat(),master.farewell];
  const gesture=step===choiceBeat+1;
  const choosing=step===choiceBeat && choice===undefined;
  const last=step===lines.length-1;
  const dillon=!last && step%2===1;
  const accent='#'+master.accentHex.toString(16).padStart(6,'0');
  return `<div class="dialog-bottom-backdrop pointer-auto">
    <div class="dialog-bottom-box" style="border-color:${accent}">
      <div class="modal-header">
        <div><div class="modal-title" style="color:${accent}">${master.name}</div>
          <div style="font-size:.86rem;color:var(--text-muted)">Zen Master · ${master.district}</div>
        </div>
        <button class="modal-close" data-action="close-modal" aria-label="Leave">✕</button>
      </div>
      <div class="modal-body">
        <div class="rpg-dialog-card" style="border-left-color:${dillon?'var(--gold)':accent}">
          <div class="rpg-speaker-name" style="color:${dillon?'var(--gold)':accent}">${dillon?'Dillon':master.name}</div>
          <div class="rpg-dialog-line">${gesture?'<em>'+lines[step]+'</em>':'“'+lines[step]+'”'}</div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px">
          ${choosing ? master.choices.map(([label],i)=>`<button class="btn-secondary" data-action="zen-choice" data-choice="${i}">${label}</button>`).join('')
            : last?'':'<button class="btn-primary" data-action="zen-next">Continue →</button>'}
          <button class="btn-secondary" style="margin-left:auto" data-action="close-modal">Leave</button>
        </div>
      </div>
    </div>
  </div>`;
}
