// @vitest-environment jsdom
import {it, expect, vi} from 'vitest';
import {GameUI} from '../src/ui/GameUI';
import {GameStore,createInitialSaveState} from '../src/engine/gameState';
import {DAYLIGHT_MUSINGS} from '../src/data/daylightMusings';
import {LEXICON_BOOKS} from '../src/data/lexiconBooks';
import {EDGY_BOOKS} from '../src/data/shopsAndEvents';

it('cycles ten walking thoughts only after dawn',()=>{
  const showInnerThought=vi.fn();
  const ui=Object.assign(Object.create(GameUI.prototype),{
    store:new GameStore(createInitialSaveState()),daylightThoughtCursor:0,
    showInnerThought,clearInnerThoughtImmediate:vi.fn()
  });
  ui.store.state.phase='modern_toronto';
  for(let i=0;i<11;i++) ui.triggerAmbientThought(true);
  expect(new Set(DAYLIGHT_MUSINGS).size).toBe(10);
  expect(showInnerThought.mock.calls.map(x=>x[0])).toEqual([...DAYLIGHT_MUSINGS,DAYLIGHT_MUSINGS[0]]);
});

it('folds one shelf without hiding the next or dropping book actions',()=>{
  const store=new GameStore(createInitialSaveState());
  store.state.ownedBookIds=[LEXICON_BOOKS[0].id,EDGY_BOOKS[0].id];
  const ui=Object.assign(Object.create(GameUI.prototype),{store,modal:{kind:'relics',tab:'books'}});
  const panel=document.createElement('div');
  panel.innerHTML=ui.renderRelicsModal();
  const shelves=panel.querySelectorAll('details');
  expect(shelves.length).toBe(2);
  shelves[0].querySelector('summary')!.click();
  expect(shelves[0].open).toBe(false);
  expect(shelves[1].open).toBe(true);
  expect(panel.querySelectorAll('[data-action="open-book-reader"]').length).toBe(2);
});
