import { Injectable } from '@angular/core';
import { BehaviorSubject, map, delay } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  private products = new BehaviorSubject<any[]>([
    { id: 1, name: 'iPhone', category: 'electronics' },
    { id: 2, name: 'MacBook', category: 'electronics' },
    { id: 3, name: 'T-shirt', category: 'clothing' },
    { id: 4, name: 'Jeans', category: 'clothing' },
  ]);

  private loading = new BehaviorSubject(false);

  getProducts() {
    return this.products.asObservable().pipe(delay(300));
  }

  getProductById(id: number) {
    return this.products
      .asObservable()
      .pipe(map((products) => products.find((product) => product.id === id)));
  }

  addProduct(product: any) {
    const current = this.products.value;
    this.products.next([...current, product]);
  }

  getLoading() {
    return this.loading.asObservable();
  }
}
