import { Routes } from '@angular/router';
import { Products } from './products/products';
import { ProductsId } from './products-id/products-id';

export const routes: Routes = [
    {path: "products" , component: Products},
    {path: "products/:id" , component: ProductsId}
];
