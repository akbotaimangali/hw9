import { Injectable, inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { mergeMap, map, catchError, of } from 'rxjs';

import { ItemsService } from '../../services/items.service';
import * as ItemsActions from './items.actions';

@Injectable()
export class ItemsEffects {
  // через inject, как в других местах проекта
  private actions$ = inject(Actions);
  private itemsService = inject(ItemsService);

  // Загрузка списка items
  loadItems$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ItemsActions.loadItems),
      mergeMap(({ query }) =>
        this.itemsService.getItems(query).pipe(
          map((items) => ItemsActions.loadItemsSuccess({ items })),
          catchError((error: HttpErrorResponse) =>
            of(
              ItemsActions.loadItemsFailure({
                error:
                  error.message || 'Failed to load items. Please try again.',
              })
            )
          )
        )
      )
    )
  );

  // Загрузка одного item по id
  loadItem$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ItemsActions.loadItem),
      mergeMap(({ id }) =>
        this.itemsService.getItemById(id).pipe(
          map((item) => ItemsActions.loadItemSuccess({ item })),
          catchError((error: HttpErrorResponse) =>
            of(
              ItemsActions.loadItemFailure({
                error:
                  error.status === 404
                    ? 'NOT_FOUND'
                    : error.message || 'Failed to load item details.',
              })
            )
          )
        )
      )
    )
  );
}
