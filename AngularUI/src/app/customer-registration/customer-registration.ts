
import { Component, signal, inject } from '@angular/core';

import {
  form,
  FormField,
  required,
  email,
  minLength
} from '@angular/forms/signals';

import { finalize } from 'rxjs';

import { CustomerService } from '../services/customer';

import {
  CustomerRegistrationRequest
} from '../models/customer';

interface Customer {
  fullName: string;
  email: string;
  password: string;
}

@Component({
  selector: 'app-customer-registration',
  imports: [FormField],
  templateUrl: './customer-registration.html',
  styleUrl: './customer-registration.css'
})
export class CustomerRegistration {

  private customerService = inject(CustomerService);

  customerModel = signal<Customer>({
    fullName: '',
    email: '',
    password: ''
  });

  customerForm = form(this.customerModel, (path) => {
    required(path.fullName, {
      message: 'Full name is required'
    });

    minLength(path.fullName, 3, {
      message: 'Minimum 3 characters required'
    });

    required(path.email, {
      message: 'Email is required'
    });

    email(path.email, {
      message: 'Enter a valid email address'
    });

    required(path.password, {
      message: 'Password is required'
    });

    minLength(path.password, 8, {
      message: 'Password must be at least 8 characters'
    });
  });

  isSubmitting = signal(false);
  successMessage = signal('');
  errorMessage = signal('');

  onRegister(event: Event) {
    debugger;

    this.customerService.getProducts().subscribe({
      next: (products) => {
        debugger;
        console.log('Products fetched successfully:', products);
      },
      error: (error) => {
        debugger;
        console.error('Error fetching products:', error);
      }
    });

    debugger;
    event.preventDefault();

    debugger;
    event.preventDefault();

    // Check frontend validation
    if (this.customerForm().invalid()) {
      return;
    }

    this.isSubmitting.set(true);
    this.successMessage.set('');
    this.errorMessage.set('');

    // Prepare data for the backend ... by copying the values from the customerModel signal -- Deep copy to avoid mutation issues
    const customer: CustomerRegistrationRequest = {
      ...this.customerModel()
    };

    // Call Angular service
    this.customerService.registerCustomer(customer)
      .pipe(
        finalize(() => {
          this.isSubmitting.set(false);
        })
      )
      .subscribe({
        next: (response) => {
          debugger;
          this.successMessage.set(
            `Customer ${response.fullName} registered successfully!`
          );

          console.log('API Response:', response);

          // Reset form after successful registration
          this.customerModel.set({
            fullName: '',
            email: '',
            password: ''
          });
        },

        error: (error) => {
          debugger;
          console.error('Registration failed:', error);

          this.errorMessage.set(
            error.error?.message ||
            'Unable to register customer. Please try again.'
          );
        }
      });
  }
}
