import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';

import { ItemsService } from '../../services/items.service';
import { Item } from '../../models/item.model';
import { ItemCard } from '../item-card/item-card';

@Component({
  selector: 'app-items-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ItemCard],
  templateUrl: './items-list.html',
  styleUrls: ['./items-list.css'],
})
export class ItemsList implements OnInit, OnDestroy {
  items: Item[] = [];
  isLoading = false;
  errorMessage = '';
  searchTerm = '';

  private routeSub?: Subscription;

  constructor(
    private itemsService: ItemsService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.routeSub = this.route.queryParamMap.subscribe((params) => {
      const q = params.get('q') ?? '';
      this.searchTerm = q;
      this.fetchItems(q);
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

  private fetchItems(query: string): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.items = [];

    this.itemsService.getItems(query).subscribe({
      next: (items) => {
        this.items = items;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Failed to load items. Please try again.';
        this.isLoading = false;
      },
    });
  }
}

