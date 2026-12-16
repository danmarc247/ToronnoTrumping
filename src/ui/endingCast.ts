import { NPCS } from '../data/npcs';
import { INDOOR_RESIDENTS } from '../data/indoorResidents';
import { CROWLEY_SALON_NPCS } from '../data/crowleySalonNpcs';
import { STREET_WANDERERS } from '../data/extraWanderers';
import { CINEMA_DIRECTORS } from '../data/cinemaDirectors';
import { SECRET_WORLD_ENTITIES } from '../data/secretQuests';
import { THELEMA_WIZARDS } from '../scene/ThelemaSimulation';
import { BOOKSTORES, PRODUCE_SHOPS } from '../data/shopsAndEvents';
import { EXTRA_BOOKSTORES, BOOKSTORE_CHARACTERS } from '../data/bookstoreExpanded';
import { zenMaster } from '../data/zenMasters';
import { DEBUG_NPC_REAL_NAMES } from '../data/debugRealNames';

const credits: Record<string,string> = {
  dillon:'Dillon', nollid:'Dillon', wanderer_stephen_innerrims:'Steve Outtrim',
  modest_mouse:'Modest Mouse', npc_barnaby:'Pan', npc_shiva_broker:'Shiva',
  npc_alchemist_twins:'Themselves', npc_charioteer:'Themselves',
  greenparsley:'GreenSage', phelan:'Phelan', coalbucket:'coalbucket', uncle_al:'Aleister Crowley'
};

export function endingCast(){
  const roles = [
    {id:'dillon',name:'Dillon'}, {id:'nollid',name:'Nollid'}, {id:'coalbucket',name:'Coalbucket'},
    {id:'greenparsley',name:'GreenParsley'}, {id:'phelan',name:'Phelan the Failing Felon'},
    {id:'modest_mouse',name:'Modest Mouse'}, {id:'lady',name:'The Immaculate Lady'},
    ...NPCS, ...STREET_WANDERERS, ...SECRET_WORLD_ENTITIES, ...THELEMA_WIZARDS,
    ...CINEMA_DIRECTORS, ...CROWLEY_SALON_NPCS, ...INDOOR_RESIDENTS,
    ...[...BOOKSTORES,...EXTRA_BOOKSTORES].map(b=>({id:b.id,name:BOOKSTORE_CHARACTERS[b.id]?.ownerName ?? b.name})),
    ...PRODUCE_SHOPS.map(s=>({id:s.id,name:s.clerkName})),
    {id:'uncle_al',name:'The Ghost of Uncle Al'}
  ];
  const shops = new Set([...BOOKSTORES,...EXTRA_BOOKSTORES,...PRODUCE_SHOPS].map(s=>s.id));
  return Array.from(new Map(roles.map(({id,name})=>{
    const zen=zenMaster(id);
    const model=DEBUG_NPC_REAL_NAMES[id];
    const actor=credits[id] ?? zen?.model ?? (id.startsWith('wiz_') ? 'Dillon' :
      shops.has(id) ? 'Toronto Local' : !model || model.includes('Original') ? 'Themselves' : model);
    return [id,{id,role:zen?.name ?? name,actor}];
  })).values());
}

const departments = [
  ['World building & environments','Google Gemini 4 Neon'],
  ['Writing & game systems','OpenAI ChatGPT Astra 6.3'],
  ['Art direction & sound','Anthropic Fable 5.2']
];

function line(parent:HTMLElement,tag:string,text:string){
  const node=document.createElement(tag);
  node.textContent=text;
  parent.append(node);
  return node;
}

function section(parent:HTMLElement,title:string){
  const group=line(parent,'section','');
  line(group,'h2',title);
  return group;
}

// Build the roll once. Percentage translation stays accurate through resizes and font loading.
export function makeCredits(host:HTMLElement) {
  const panel=document.createElement('div');
  panel.className='final-credits';
  const roll=line(panel,'div','');
  roll.className='credits-roll';
  const cast=endingCast();
  const last=cast.pop()!;
  const main=section(roll,'Cast');
  const grid=line(main,'div','');
  grid.className='credits-pairs';
  for(const {role,actor} of cast) {
    if(actor==='Toronto Local'||actor==='Themselves') continue;
    const row=line(grid,'div','');
    line(row,'span',role);
    line(row,'strong',actor);
  }
  for (const [actor,title] of [['Themselves','As themselves'],['Toronto Local','The shopkeepers']]) {
    const group=section(roll,title);
    if(actor==='Toronto Local') line(group,'strong','Toronto Local');
    for (const member of cast.filter(m=>m.actor===actor)) line(group,'div',member.role);
  }
  const guest=section(roll,'and…');
  line(guest,'p',last.role);
  line(guest,'strong',last.actor);
  const production=section(roll,'Technical credits');
  for(const [role,name] of departments) {
    line(production,'p',role);
    line(production,'strong',name);
  }
  line(production,'p','Somewhat Limited Creative Control').className='credits-aside';
  line(production,'strong','Coalbucket').className='credits-aside';
  const stack=section(roll,'Built with');
  line(stack,'strong','TypeScript · Three.js · WebGL');
  line(stack,'strong','Web Audio · Vite · Electron');
  line(stack,'i','✦');
  host.replaceChildren(panel);
  const start=15;
  return (time:number,duration:number)=>{
    const u=Math.max(0,Math.min(1,(time-start)/(duration-start)));
    panel.style.opacity=String(Math.max(0,Math.min(1,(time-start)/2,(duration-time)/3)));
    roll.style.transform='translate3d(0,calc('+ (94-62*u)+'vh - '+ (100*u)+'%),0)';
  };
}
