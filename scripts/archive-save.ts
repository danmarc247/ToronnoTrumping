// Run only in an isolated Node process. Never read a player's browser storage.
import {existsSync, readFileSync, writeFileSync} from 'node:fs';
import {BUILD_NUMBER} from '../src/buildInfo';
import {GameStore, createInitialSaveState, normalizeSaveState} from '../src/engine/gameState';
import {COLLECTIBLES} from '../src/data/collectibles';

const target = 'tests/fixtures/saves/build-' + BUILD_NUMBER + '.json';
const storage = new Map<string,string>();
Object.defineProperty(globalThis,'localStorage',{value:{
  getItem: (key:string)=>storage.get(key) ?? null,
  setItem: (key:string,value:string)=>storage.set(key,value)
}});
const store = new GameStore(createInitialSaveState());
store.startGame();
for (const item of COLLECTIBLES) {
  item.spawnLocations.forEach((_,i)=>store.collectWorldItem(item.id+'@'+i,item.id));
}
for (const card of store.majorCards.slice(0,2)) {
  const result = store.attemptCardRitual(card.id,card.quest.riddleChoices.findIndex(c=>c.correct));
  if (!result.ok) throw new Error(result.response);
}
store.saveToStorage();
const payload = storage.get('toronno_trumping_save_v1')!;
const previous = existsSync(target);
const raw = previous ? readFileSync(target,'utf8') : payload;
const state = normalizeSaveState(JSON.parse(raw));
if (!state || JSON.parse(raw).lastSavedAtBuild !== BUILD_NUMBER || state.collectedCardIds.length !== 2)
  throw new Error('Invalid release fixture '+target);
if (!previous) writeFileSync(target,raw+'\n',{flag:'wx'});
console.log(previous ? 'Kept existing fixture' : 'Archived synthetic save',target);
