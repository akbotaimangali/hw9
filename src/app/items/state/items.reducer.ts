import { createReducer, on } from '@ngrx/store';
import * as ItemsActions from './items.actions';
import { Item } from '../../models/item.model';

export interface ItemsState {
  items: Item[];
  selectedItem: Item | null;

  listLoading: boolean;
  detailsLoading: boolean;

  listError: string | null;
  detailsError: string | null;
}

export const initialState: ItemsState = {
  items: [],
  selectedItem: null,

  listLoading: false,
  detailsLoading: false,

  listError: null,
  detailsError: null,
};

export const itemsReducer = createReducer(
  initialState,

  // LIST
  on(ItemsActions.loadItems, (state) => ({
    ...state,
    listLoading: true,
    listError: null,
  })),

  on(ItemsActions.loadItemsSuccess, (state, { items }) => ({
    ...state,
    items,
    listLoading: false,
  })),

  on(ItemsActions.loadItemsFailure, (state, { error }) => ({
    ...state,
    listLoading: false,
    listError: error,
  })),

  // DETAILS
  on(ItemsActions.loadItem, (state) => ({
    ...state,
    detailsLoading: true,
    detailsError: null,
    // можно очистить выбранный айтем, если хочешь:
    // selectedItem: null,
  })),

  on(ItemsActions.loadItemSuccess, (state, { item }) => ({
    ...state,
    selectedItem: item,
    detailsLoading: false,
  })),

  on(ItemsActions.loadItemFailure, (state, { error }) => ({
    ...state,
    detailsLoading: false,
    detailsError: error,
  }))
);
