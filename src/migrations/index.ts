import * as migration_20261204_143829_inicial from './20261204_143829_inicial';

export const migrations = [
  {
    up: migration_20261204_143829_inicial.up,
    down: migration_20261204_143829_inicial.down,
    name: '20261204_143829_inicial'
  },
];
