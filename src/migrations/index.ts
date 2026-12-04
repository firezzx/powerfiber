import * as migration_20261204_145036_inicial from './20261204_145036_inicial';

export const migrations = [
  {
    up: migration_20261204_145036_inicial.up,
    down: migration_20261204_145036_inicial.down,
    name: '20261204_145036_inicial'
  },
];
