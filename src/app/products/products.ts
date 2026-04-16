import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, FormControl, ReactiveFormsModule } from '@angular/forms';
import { ProductsService } from '../products-service';
import { ActivatedRoute } from '@angular/router';
import { map, switchMap, debounceTime, distinctUntilChanged, startWith, combineLatest } from 'rxjs';

@Component({
  selector: 'app-products',
  imports: [CommonModule, RouterModule, FormsModule, ReactiveFormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  newProductName = signal('');
  newProductCategory = signal('');
  searchControl = new FormControl('', { nonNullable: true });
  categoryControl = new FormControl('', { nonNullable: true });

  products = combineLatest([
    this.searchControl.valueChanges.pipe(startWith(''), debounceTime(300), distinctUntilChanged()),
    this.categoryControl.valueChanges.pipe(
      startWith(''),
      debounceTime(300),
      distinctUntilChanged(),
    ),
  ]).pipe(
    switchMap(([search, category]) =>
      this.productsService.getProducts().pipe(
        map((products) =>
          products.filter((p) => {
            const matchSearch = search ? p.name.toLowerCase().includes(search.toLowerCase()) : true;
            const matchCategory = category
              ? p.category.toLowerCase() === category.toLowerCase()
              : true;
            return matchSearch && matchCategory;
          }),
        ),
      ),
    ),
  );

  constructor(
    private productsService: ProductsService,
    private route: ActivatedRoute,
  ) {}

  get loading() {
    return this.productsService.getLoading();
  }

  addProduct() {
    if (this.newProductName().trim()) {
      const newProduct = {
        id: Date.now(),
        name: this.newProductName(),
        category: this.newProductCategory() || 'other',
      };
      this.productsService.addProduct(newProduct);
      this.newProductName.set('');
      this.newProductCategory.set('');
    }
  }
}
