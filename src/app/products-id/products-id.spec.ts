import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductsId } from './products-id';

describe('ProductsId', () => {
  let component: ProductsId;
  let fixture: ComponentFixture<ProductsId>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductsId],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductsId);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
