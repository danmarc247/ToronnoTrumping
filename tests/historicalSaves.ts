// @ts-expect-error Node types are not installed in the browser project.
import {readFileSync,readdirSync} from 'node:fs';
const directory = 'tests/fixtures/saves';
export const builds = (readdirSync(directory) as string[])
  .filter(name=>/^build-\d+\.json$/.test(name))
  .map(name=>Number(name.slice(6,-5))).sort((a,b)=>a-b);
export function historicalSave(build:number):string {
  return readFileSync(directory+'/build-'+build+'.json','utf8');
}
