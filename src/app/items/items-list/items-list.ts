import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription, Observable } from 'rxjs';

import { ItemCard } from '../item-card/item-card';

// NgRx
import { Store } from '@ngrx/store';
import {
  selectItemsList,
  selectItemsListLoading,
  selectItemsListError,
} from '../state/items.selectors';
import * as ItemsActions from '../state/items.actions';

@Component({
  selector: 'app-items-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ItemCard],
  templateUrl: './items-list.html',
  styleUrls: ['./items-list.css'],
})
export class ItemsList implements OnInit, OnDestroy {
  items$!: Observable<any[]>;
  isLoading$!: Observable<boolean>;
  errorMessage$!: Observable<string | null>;

  searchTerm = '';

  private routeSub?: Subscription;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private store: Store
  ) {
    // инициализируем поля здесь, когда store уже есть
    this.items$ = this.store.select(selectItemsList);
    this.isLoading$ = this.store.select(selectItemsListLoading);
    this.errorMessage$ = this.store.select(selectItemsListError);
  }

  ngOnInit(): void {
    this.routeSub = this.route.queryParamMap.subscribe((params) => {
      const q = params.get('q') ?? '';
      this.searchTerm = q;

      this.store.dispatch(ItemsActions.loadItems({ query: q }));
    });
  }

  ngOnDestroy(): void {
    this.routeSub?.unsubscribe();
  }

  onSearch(): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { q: this.searchTerm || null },
      queryParamsHandling: 'merge',
    });
  }
}
