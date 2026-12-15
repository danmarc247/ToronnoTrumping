import {it,expect} from 'vitest';
import {ThelemaGatheringSim} from '../src/scene/ThelemaSimulation';
import {gatheringThought,gatheringHint,looseSpeech} from '../src/data/gatheringNights';
import {createInitialSaveState,normalizeSaveState,GameStore} from '../src/engine/gameState';

it('lets a sober regular realise what was saved for him, across reloads',()=>{
  const store=new GameStore(createInitialSaveState());
  const inventory={...store.state.inventory};
  for(let i=0;i<11;i++){
    expect(gatheringHint(i)).toBeTruthy();
    expect(gatheringThought(i)).not.toContain('Friendship');
    store.enterBuilding('thelema_lodge');
    store.exitBuilding();
    store.state=normalizeSaveState(JSON.parse(JSON.stringify(store.state)))!;
    expect(store.state.gatheringVisits).toBe(i+1);
  }
  expect(gatheringThought(store.state.gatheringVisits)).toContain('Friendship');
  expect(store.state.thelemaBeersDrunk).toBe(0);
  expect(store.state.inventory).toEqual(inventory);
});

it('progresses to fragments while the acolytes ramble on, then sobers up',()=>{
  const sim=new ThelemaGatheringSim();
  sim.beginVisit(0);
  for(let n=0;n<12;n++) sim.raiseGlass();
  const lines=Array.from({length:12},(_,i)=>sim.supperReply('ordinary',i));
  expect(new Set(lines).size).toBe(12);
  expect(lines.join(' ')).toMatch(/Ewk/);
  expect(lines.join(' ')).toMatch(/Coalbucket/);
  sim.triggerDillonInterjection(lines[0],12);
  expect(sim.getFeedLines().at(-1)?.speaker).not.toBe('Dillon');
  expect(looseSpeech(7,0)).toContain('Ewk');
  sim.beginVisit(20);
  expect(sim.supperReply('ordinary',0)).toBe('ordinary');
});
