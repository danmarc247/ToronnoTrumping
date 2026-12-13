'use strict';

const { contextBridge } = require('electron');

function readVersionArg(argv) {
  if (!Array.isArray(argv)) return '1.0.0';
  const prefix = '--toronno-version=';
  for (const arg of argv) {
    if (typeof arg === 'string' && arg.startsWith(prefix)) {
      const value = arg.slice(prefix.length).trim();
      if (value) return value;
    }
  }
  return '1.0.0';
}

const runtimeVersions = Object.freeze({
  electron: (process.versions && process.versions.electron) || '',
  chrome: (process.versions && process.versions.chrome) || '',
  node: (process.versions && process.versions.node) || ''
});

const toronnoDesktop = Object.freeze({
  isElectron: true,
  platform: process.platform,
  arch: process.arch,
  version: readVersionArg(process.argv),
  versions: runtimeVersions
});

contextBridge.exposeInMainWorld('toronnoDesktop', toronnoDesktop);
contextBridge.exposeInMainWorld('__ELECTRON_HOST__', toronnoDesktop);
