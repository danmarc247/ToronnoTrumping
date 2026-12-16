import { renderTurn } from './EncounterTurn';
import { sessions, subjects, type Session } from '../data/phelan';
import { cities, exhibits, type Exhibit } from '../data/specialVisits';
import { leaveButton } from './modalClose';

export type VisitModal =
  | {kind:'cave'; exhibit:Exhibit; city:number}
  | {kind:'phelan'; topic:Session; step:number; seen:Session[]; gift?:boolean};

export function renderVisit(m:VisitModal){
  let speaker:string,line:string,buttons='',title:string;
  if(m.kind==='cave'){
    title="Coalbucket’s Man Cave";
    speaker=exhibits[m.exhibit][0];
    line=m.exhibit==='sign' ? 'Out for business! Always be winning! Find me in the city of... '+cities[m.city]+'!' : exhibits[m.exhibit][1];
    if(m.exhibit==='sign') buttons='<button class="btn-primary" data-action="cave-sign">Check again</button>';
  } else {
    const lines=sessions[m.topic];
    [speaker,line]=lines[m.step];
    const more=m.step+1<lines.length;
    const available=subjects.filter(([id])=>id!=='gift'||m.seen.some(t=>t!=='hello'&&t!=='gift'));
    const next=available.find(([id])=>!m.seen.includes(id)) ?? available[0];
    const option=([id,label]:[Session,string],primary=false)=>
      `<button class="${primary?'btn-primary':'btn-secondary'}" data-action="phelan-topic" data-value="${id}">${m.seen.includes(id)?'↻ ':''}${label}</button>`;
    return renderTurn({title:'Phelan the Failing Felon',subtitle:'Phelan’s Guitar Kennel',accent:'#efba81',
      speaker,line,step:m.step,total:lines.length,
      actions:more?'<button class="btn-primary" data-action="phelan-next">Continue →</button>':option(next,true),
      topics:more?'':available.filter(v=>v!==next).map(v=>option(v)).join(''),
      notice:m.gift?'Legendary book received · Phelan’s Guide to Soothe Dogs with Guiltar Music · Relics → Books':''});
  }
  return `<div class="dialog-bottom-backdrop pointer-auto"><section class="dialog-bottom-box" role="dialog">
    <div class="modal-header"><div class="modal-title">${title}</div>${leaveButton}</div>
    <div class="modal-body"><div class="rpg-dialog-card" style="border-left-color:#d6a06b">
    <div class="rpg-speaker-name">${speaker}</div><div class="rpg-dialog-line">${line}</div>
    </div>
    <div class="dialog-actions-primary">${buttons}<button class="btn-secondary dialog-leave-btn" data-action="close-modal">Step back</button></div></div></section></div>`;
}
