import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductsService } from '../products-service';
import { ActivatedRoute } from '@angular/router';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-products-id',
  imports: [CommonModule, RouterModule],
  templateUrl: './products-id.html',
  styleUrl: './products-id.css',
})
export class ProductsId {
 get product() {
    return this.route.params.pipe(
      switchMap((params) => this.productsService.getProductById(+params['id'])),
    );
  }

  constructor(
    private productsService: ProductsService,
    private route: ActivatedRoute,
  ) {}
}
