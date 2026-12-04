import * as migration_20261204_145036_inicial from './20261204_145036_inicial';
import * as migration_20261204_154000_imagenes_externas from './20261204_154000_imagenes_externas';

export const migrations = [
  {
    up: migration_20261204_145036_inicial.up,
    down: migration_20261204_145036_inicial.down,
    name: '20261204_145036_inicial',
  },
  {
    up: migration_20261204_154000_imagenes_externas.up,
    down: migration_20261204_154000_imagenes_externas.down,
    name: '20261204_154000_imagenes_externas'
  },
];
