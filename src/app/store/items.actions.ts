import { createAction, props } from '@ngrx/store';
import { Item } from './item';

export const addItem = createAction(
  '[Items] Add Item',
  props<{ item: Item }>()
);

export const removeItem = createAction(
  '[Items] Remove Item',
  props<{ id: number }>()
);

export const voteUp = createAction(
  '[Items] Vote Up',
  props<{ id: number }>()
);

export const voteDown = createAction(
  '[Items] Vote Down',
  props<{ id: number }>()
);
