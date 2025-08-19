import Dexie from 'dexie';
import { Item } from '../store/item';

export class AppDB extends Dexie {
  items!: Dexie.Table<Item, number>;

  constructor() {
    super('AppDB');
    this.version(1).stores({
      items: '++id,nombre,descripcion,votosPos,votosNeg'
    });
  }
}

export const db = new AppDB();

