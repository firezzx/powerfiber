import * as migration_20261204_145036_inicial from './20261204_145036_inicial';
import * as migration_20261204_154000_imagenes_externas from './20261204_154000_imagenes_externas';
import * as migration_20261204_170626_archivos_copiados from './20261204_170626_archivos_copiados';

export const migrations = [
  {
    up: migration_20261204_145036_inicial.up,
    down: migration_20261204_145036_inicial.down,
    name: '20261204_145036_inicial',
  },
  {
    up: migration_20261204_154000_imagenes_externas.up,
    down: migration_20261204_154000_imagenes_externas.down,
    name: '20261204_154000_imagenes_externas',
  },
  {
    up: migration_20261204_170626_archivos_copiados.up,
    down: migration_20261204_170626_archivos_copiados.down,
    name: '20261204_170626_archivos_copiados'
  },
];
