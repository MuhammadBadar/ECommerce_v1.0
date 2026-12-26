import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductRegisteration } from './product-registeration';

describe('ProductRegisteration', () => {
  let component: ProductRegisteration;
  let fixture: ComponentFixture<ProductRegisteration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductRegisteration],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductRegisteration);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
