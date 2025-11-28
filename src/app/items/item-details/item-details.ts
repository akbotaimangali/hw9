import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

import { Observable } from 'rxjs';

// NgRx
import { Store } from '@ngrx/store';
import {
  selectSelectedItem,
  selectItemDetailsLoading,
  selectItemDetailsError,
} from '../state/items.selectors';
import * as ItemsActions from '../state/items.actions';

@Component({
  selector: 'app-item-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './item-details.html',
  styleUrls: ['./item-details.css'],
})
export class ItemDetails implements OnInit {
  item$!: Observable<any>;
  isLoading$!: Observable<boolean>;
  errorMessage$!: Observable<string | null>;

  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private router: Router,
    private store: Store
  ) {
    // тут уже можно безопасно использовать store
    this.item$ = this.store.select(selectSelectedItem);
    this.isLoading$ = this.store.select(selectItemDetailsLoading);
    this.errorMessage$ = this.store.select(selectItemDetailsError);
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.router.navigateByUrl('/items');
      return;
    }

    this.store.dispatch(ItemsActions.loadItem({ id }));
  }

  goBack(): void {
    if (window.history.length > 1) {
      this.location.back();
    } else {
      this.router.navigateByUrl('/items');
    }
  }
}
