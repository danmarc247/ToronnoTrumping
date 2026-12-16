import { describe, expect, it } from 'vitest';
import { EDGY_BOOKS, ORGANIC_PRODUCE } from '../src/data/shopsAndEvents';
import { computeEconomyProgress, getDynamicBookPrice, getDynamicProducePrice } from '../src/data/economyPricing';
import { createInitialSaveState, GameStore } from '../src/engine/gameState';

function wallet(dollars: number, chickenCount: number) {
  const store = new GameStore(createInitialSaveState(), 'memory');
  Object.assign(store.state, { dollars, chickenCount, organicNourishment: 25 });
  return store;
}

const book = EDGY_BOOKS[0];
const produce = ORGANIC_PRODUCE.find(p => !p.id.includes('tomato'))!;
type Payment = 'cash' | 'barter' | 'auto';

describe.each(['book', 'produce', 'greens'] as const)('%s payments', item => {
  function offer(store: GameStore) {
    const progress = computeEconomyProgress(store.state);
    const price = item === 'book' ? getDynamicBookPrice(book.dollarDisplay, book.chickenPrice, progress)
      : item === 'produce' ? getDynamicProducePrice(produce.priceTag, produce.chickenPrice, progress)
      : { dollarCost: 14, chickenCost: 1 };
    const buy = (mode: Payment) => item === 'book' ? store.buyEdgyBook(book.id, mode)
      : item === 'produce' ? store.buyOrganicProduce(produce.id, mode) : store.buyStapleGreens(mode);
    return { ...price, buy };
  }

  it.each([
    ['cash', 10000, 100, 'cash'],
    ['barter', 10000, 100, 'barter'],
    ['auto', 10000, 100, 'cash'],
    ['auto', 0, 100, 'barter']
  ] as const)('uses %s with $%i and %i poultry, charging only %s', (mode, cash, poultry, charged) => {
    const store = wallet(cash, poultry);
    const { dollarCost, chickenCost, buy } = offer(store);
    expect(buy(mode).ok).toBe(true);
    expect(store.state.dollars).toBe(cash - (charged === 'cash' ? dollarCost : 0));
    expect(store.state.chickenCount).toBe(poultry - (charged === 'barter' ? chickenCost : 0));
    if (item === 'greens') expect(store.getOrganicNourishment()).toBe(63);
    else if (item === 'book') expect(store.state.ownedBookIds).toContain(book.id);
    else expect(store.state.ownedProduceIds).toContain(produce.id);
  });

  it.each([['cash',0,100], ['barter',10000,0], ['auto',0,0]] as const)(
    'refuses unaffordable %s without changing inventory, energy or either balance', (mode,cash,poultry) => {
      const store = wallet(cash,poultry);
      const before = structuredClone(store.state);
      expect(offer(store).buy(mode).ok).toBe(false);
      expect(store.state).toEqual(before);
    });
});

it('refuses missing titles, unavailable produce and coffee below the $5 price', () => {
  const store = wallet(4,100);
  const before = structuredClone(store.state);
  expect(store.buyEdgyBook('missing').ok).toBe(false);
  expect(store.buyOrganicProduce('missing').ok).toBe(false);
  expect(store.buyMushroomCoffee()).toBe(false);
  expect(store.state).toEqual(before);
});

it('rejects invalid and excess poultry sales and applies the upgraded rate to each piece', () => {
  const store = wallet(0,2);
  for (const n of [0,-1,.5,NaN,Infinity,3]) expect(store.sellPoultryForCash(n).ok).toBe(false);
  expect(store.state).toMatchObject({dollars:0,chickenCount:2});
  store.state.internalizedThoughtIds = ['thought_garment_dialectic'];
  expect(store.sellPoultryForCash(2)).toMatchObject({ok:true,earned:36});
  expect(store.state).toMatchObject({dollars:36,chickenCount:0});
});
