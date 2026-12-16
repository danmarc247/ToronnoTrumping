import { renderTurn } from './EncounterTurn';
import { branches, talks, wares, type Talk, EMPORIUM } from '../data/greenParsley';
import { leaveButton } from './modalClose';

export type HempModal = {
  kind:'hemp';
  topic:Talk;
  step:number;
  seen:Talk[];
  browsing:boolean;
  product?:number;
  gift?:boolean;
  feedback:string;
};

export function renderHemp(m:HempModal, details:string,dollars:number) {
  const button = (label:string, action:string, value:string|number='') =>
    `<button class="btn-secondary" data-action="hemp-${action}" data-value="${value}">${label}</button>`;
  let body = '', controls = '';
  if (m.browsing && m.product === undefined) {
    const notes=['Wrapped in waxed paper, with a crooked sugar moon.','A tiny amber bottle with a handwritten label.','A paper bag tied with an alarming number of knots.','One spool, dyed to match the proprietor.','A pair of crescents in a battered biscuit tin.'];
    body = `<div class="shop-notice">💵 Cash · $${dollars}</div>
      <div class="tabs-row" style="margin-bottom:10px"><button class="tab-btn active" data-action="hemp-browse">Shelves</button>
        <button class="tab-btn" data-action="hemp-talk">Talk to GreenParsley</button></div>
      <div class="item-grid">${wares.map(([name,price],i)=>`
        <div class="item-card" style="display:flex;flex-direction:column;gap:8px">
          <div style="display:flex;justify-content:space-between;gap:6px;align-items:flex-start"><strong style="font:600 1rem var(--font-serif);color:#8ee8a6">${name}</strong>
          <span class="hud-pill">$${price}</span></div>
          <div style="color:var(--text-muted);font-size:.84rem;line-height:1.45;flex:1">${notes[i]}</div>
          <button class="btn-secondary" data-action="hemp-buy" data-value="${i}" aria-label="Buy ${name} for $${price}">Buy · $${price}</button>
        </div>`).join('')}</div>`;
    body += details + (m.feedback ? `<p>${m.feedback}</p>` : '');

  } else {
    const lines=talks[m.topic];
    const more=m.step+1<lines.length;
    const choices=branches[m.topic];
    let topics='';
    if(m.browsing) controls=button('Back to shelves','browse');
    else if(more) controls=button('Continue →','next');
    else if(choices) controls=choices.map(([id,label])=>button(label,'topic',id)).join('');
    else {
      const options:[Talk,string][]=[['number','Ask about 420'],['circle','The ensō'],['teacher','Zen texts']];
      if(m.seen.length) options.push(['farewell','Who should I ask?']);
      const primary=options.find(([id])=>!m.seen.includes(id))??options[0];
      controls=button(primary[1],'topic',primary[0]);
      topics=options.filter(v=>v!==primary).map(([id,label])=>button((m.seen.includes(id)?'↻ ':'')+label,'topic',id)).join('');
    }
    return renderTurn({title:'GreenParsley',subtitle:m.browsing?wares[m.product!][0]:'Fake Zen Master Extraordinaire',
      accent:'#88dc9b',speaker:m.browsing||m.step%2===0?'Dillon':'GreenParsley',
      line:m.browsing?wares[m.product!][2]:lines[m.step].replace('*your*','your'),
      step:m.browsing?0:m.step,total:m.browsing?1:lines.length,topics,
      actions:controls.replace('btn-secondary','btn-primary')+(m.browsing?'':button('Browse shelves','browse')),
      notice:!m.browsing&&m.gift?'Received GreenParsley’s Zen Riddles · Relics → Books':''});
  }
  return `<div class="dialog-bottom-backdrop pointer-auto"><section class="dialog-bottom-box" role="dialog">
    <div class="modal-header"><div><div class="modal-title" style="color:#88dc9b">${m.browsing?EMPORIUM.name:'GreenParsley'}</div>
    <div class="modal-subtitle">${m.browsing?'Counter prices · Select an item to buy':'Fake Zen Master Extraordinaire'}</div></div>${leaveButton}</div>
    <div class="modal-body">${body}<div class="dialog-actions-primary">${controls}
    <button class="btn-secondary dialog-leave-btn" data-action="close-modal">Leave</button></div></div></section></div>`;
}
