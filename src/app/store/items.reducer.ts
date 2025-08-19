import { createReducer, on } from '@ngrx/store';
import { addItem, removeItem, voteUp, voteDown } from './items.actions';
import { Item } from './item';

export interface ItemsState {
  items: Item[];
}

export const initialState: ItemsState = {
  items: []
};

export const itemsReducer = createReducer(
  initialState,
  on(addItem, (state, { item }) => ({ ...state, items: [...state.items, item] })),
  on(removeItem, (state, { id }) => ({ ...state, items: state.items.filter(i => i.id !== id) })),
  on(voteUp, (state, { id }) => ({
    ...state,
    items: state.items.map(i => i.id === id ? { ...i, votosPos: i.votosPos + 1 } : i)
  })),
  on(voteDown, (state, { id }) => ({
    ...state,
    items: state.items.map(i => i.id === id ? { ...i, votosNeg: i.votosNeg + 1 } : i)
  }))
);






