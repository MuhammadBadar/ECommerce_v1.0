import { Component, inject, signal } from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';
import { ProductService } from '../services/product';

interface Product {
  productId: string;
  productName: string;
  productDescription: string;
  productPrice: number | null;
}

@Component({
  selector: 'app-product-registeration',
  imports: [FormField],
  templateUrl: './product-registeration.html',
  styleUrl: './product-registeration.css',
})
export class ProductRegisteration {
  private productService = inject(ProductService);
  
  productModel = signal<Product>({
    productId: '',
    productName: '',
    productDescription: '',
    productPrice: null,
  });

  productForm = form(this.productModel, (path) => {
    required(path.productId, {
      message: 'Product Id is required',
    });

    required(path.productName, {
      message: 'Product Name is required',
    });

    required(path.productDescription, {
      message: 'Product Description is required',
    });

    required(path.productPrice, {
      message: 'Product Price is required',
    });
  });

  isSubmitting = signal(false);
  successMessage = signal('');
  errorMessage = signal('');

  onRegister(event: Event) {
    this.productService.getProducts().subscribe({
      next: (products) => {
        console.log('Products fetched successfully:', products);
      },
      error: (error) => {
        console.error('Error fetching products:', error);
      },
    });

    event.preventDefault();

    // Check frontend validation
    if (this.productForm().invalid()) {
      return;
    }

    this.isSubmitting.set(true);
    this.successMessage.set('');
    this.errorMessage.set('');
  }
}
