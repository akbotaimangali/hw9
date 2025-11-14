import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Item } from '../models/item.model';

interface ProductsResponse {
  products: Item[];
  total: number;
  skip: number;
  limit: number;
}

@Injectable({
  providedIn: 'root',
})
export class ItemsService {
  private readonly baseUrl = 'https://dummyjson.com/products';

  constructor(private http: HttpClient) {}

  // server-side search
  getItems(query?: string, page: number = 1): Observable<Item[]> {
    const limit = 20;
    const skip = (page - 1) * limit;

    let url = this.baseUrl;
    let params = new HttpParams()
      .set('limit', limit)
      .set('skip', skip);

    if (query && query.trim().length > 0) {
      url = `${this.baseUrl}/search`;
      params = params.set('q', query.trim());
    }

    return this.http
      .get<ProductsResponse>(url, { params })
      .pipe(map((res) => res.products));
  }

  getItemById(id: string | number): Observable<Item> {
    return this.http.get<Item>(`${this.baseUrl}/${id}`);
  }
}
