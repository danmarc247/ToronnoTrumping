import { renderTurn } from './EncounterTurn';
import { subjects, type Session } from '../data/phelan';
import type { SaveState } from '../types/game';
import { isReading, margins, readingIds, readings, type Reading } from '../data/phelanReadings';
import { availableReadings, bookmark, discussed, linesFor, type Topic } from '../engine/phelanVisits';
import { QABALAH_PATHS, SEPHIROTH, getQabalahPathByCardId } from '../data/qabalah';
import { cities, exhibits, type Exhibit } from '../data/specialVisits';
import { leaveButton } from './modalClose';

export type VisitModal =
  | {kind:'cave'; exhibit:Exhibit; city:number}
  | {kind:'phelan'; topic:Topic; step:number; seen:Topic[]; gift?:boolean; library?:boolean; notes?:boolean};

// Only the disclosure state changes between turns of the same reading.
const deskContent=new Map<Reading,string>();
function readingDesk(id:Reading,open:boolean) {
  if(!deskContent.has(id)) deskContent.set(id,renderReadingNote(id));
  return `<details class="phelan-notes" ${open?'open':''}>${deskContent.get(id)}</details>`;
}

function renderReadingNote(id:Reading) {
  const path=getQabalahPathByCardId(id)!;
  const [reference,question]=margins[id];
  const a=SEPHIROTH[path.from], b=SEPHIROTH[path.to];
  const lines=QABALAH_PATHS.map(p=>{
    const f=SEPHIROTH[p.from], t=SEPHIROTH[p.to];
    return `<line x1="${f.treeX}" y1="${f.treeY}" x2="${t.treeX}" y2="${t.treeY}" stroke="${p===path?'#ffd180':'#766378'}" stroke-width="${p===path?3:0.8}"/>`;
  }).join('');
  const dots=Object.values(SEPHIROTH).map(s=>
    `<circle cx="${s.treeX}" cy="${s.treeY}" r="4" fill="${s===a||s===b?'#ffd180':'#392f43'}" stroke="#ab9076"/>`).join('');
  return `<summary>On the Tree · ${path.hebrewName} · ${a.name} ↔ ${b.name}</summary>
    <div><svg aria-hidden="true" viewBox="11 4 78 96">${lines}${dots}</svg>
      <div><strong>${path.hebrew} · ${path.attribution} · ${a.meaning} ↔ ${b.meaning}</strong>
      <p>${question}</p><small>The Book of Thoth · Atu ${path.roman} &nbsp; / &nbsp; ${reference}</small></div>
    </div>`;
}

function visitHint(ids:Reading[]) {
  const total=readingIds.length;
  return `<div class="phelan-hint"><strong>${ids.length} of ${total} discussions unlocked</strong>
    ${ids.length<total?'Come back regularly with new Major Arcana. Phelan saves your place.':'Return any time to resume or revisit a card.'}</div>`;
}

function readingList(s:SaveState,ids:Reading[]) {
  return `<div class="dialog-bottom-backdrop pointer-auto"><section class="dialog-bottom-box" role="dialog" aria-label="Read with Phelan">
    <div class="modal-header"><div><div class="modal-title">On Phelan’s workbench</div>
      <div class="modal-subtitle">The Book of Thoth · ${ids.filter(id=>discussed(s,id)).length} of ${ids.length} discussed</div></div>${leaveButton}</div>
    <div class="modal-body phelan-list">${visitHint(ids)}${ids.map(id=>{
      const page=bookmark(s,id);
      const [card,question]=readings[id][0].split(' · ');
      return `<button class="btn-secondary" data-action="phelan-topic" data-value="${id}">
        <span>${card}<small>${page?'Resume '+(page+1)+' / '+linesFor(id).length:discussed(s,id)?'↻ Revisit':'New'}</small></span>${question}</button>`;
    }).join('')}</div>
    <div class="modal-header"><button class="btn-secondary" data-action="phelan-library">← Conversation</button></div>
  </section></div>`;
}

export function renderVisit(m:VisitModal,s:SaveState){
  let speaker:string,line:string,buttons='',title:string;
  if(m.kind==='cave'){
    title="Coalbucket’s Man Cave";
    speaker=exhibits[m.exhibit][0];
    line=m.exhibit==='sign' ? 'Out for business! Always be winning! Find me in the city of... '+cities[m.city]+'!' : exhibits[m.exhibit][1];
    if(m.exhibit==='sign') buttons='<button class="btn-primary" data-action="cave-sign">Check again</button>';
  } else {
    const ids=availableReadings(s);
    if(m.library) return readingList(s,ids);
    const lines=linesFor(m.topic);
    const study=isReading(m.topic) ? m.topic : null;
    [speaker,line]=lines[m.step];
    const more=m.step+1<lines.length;
    const available=subjects.filter(([id])=>id!=='gift'||m.seen.some(t=>isReading(t)||subjects.some(([k])=>k===t&&k!=='gift')));
    const next=available.find(([id])=>!m.seen.includes(id)) ?? available[0];
    const option=([id,label]:[Session,string],primary=false)=>
      `<button class="${primary?'btn-primary':'btn-secondary'}" data-action="phelan-topic" data-value="${id}">${m.seen.includes(id)?'↻ ':''}${label}</button>`;
    const unread=ids.filter(id=>!discussed(s,id)).length;
    const library=ids.length ? `<button class="btn-secondary" data-action="phelan-library">Discuss cards${unread?' · '+unread+' new':''}</button>` : '';
    const guide=!more && m.topic==='referral'?'<button class="btn-secondary" data-action="guide-hemp">Track GreenParsley</button>':'';
    const back=study && m.step ? '<button class="btn-secondary" data-action="phelan-prev">← Back</button>' : '';
    const advance=more?'<button class="btn-primary" data-action="phelan-next">Continue →</button>':option(next,true);
    return renderTurn({title:'Phelan the Failing Felon',subtitle:study?readings[study][0]:'Phelan’s Guitar Kennel',accent:'#efba81',
      speaker,line,step:m.step,total:lines.length,
      notes:study?readingDesk(study,Boolean(m.notes)):!more?visitHint(ids):undefined,
      panelClass:'phelan-conversation',
      actions:back+advance+(more&&!study?'':library)+guide,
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
