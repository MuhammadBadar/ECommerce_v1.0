
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';

import {
  CustomerRegistrationRequest,
  CustomerRegistrationResponse
} from '../models/customer';
import { ProductVM } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {

  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7001/api/customers';
  private apiUrl2 = 'https://localhost:7266/api/Product/GetProducts';
  private baseApiUrl = 'https://localhost:7266/api/';


  saveProduct(value: ProductVM): Observable<any> {
    return this.http.post(this.baseApiUrl + 'Product/SaveProduct', value);
  }

  updateProduct(value: ProductVM): Observable<ProductVM> {
    return this.http.post<any>(this.baseApiUrl + 'Product/UpdateProduct', value).pipe();
  }

  getProductById(id: number): Observable<any> {
    return this.http.get<any>(this.baseApiUrl + 'Product/' + id).pipe()
  }

  getProducts(): Observable<any> {
    debugger;
    return this.http.get<any>(this.apiUrl2).pipe(
      
      catchError(error => {
        debugger;
        console.error('Get products API error:', error);
        return throwError(() => error);
      })
    );
  } 

  
  
  
  registerCustomer(
    customer: CustomerRegistrationRequest
  ): Observable<CustomerRegistrationResponse> {
    debugger
    return this.http
      .post<CustomerRegistrationResponse>( // this call goes to the backend API endpoint for customer registration
        this.apiUrl,
        customer
      )
      .pipe(
        catchError(error => {
          debugger;
          console.error('Customer registration API error:', error);

          return throwError(() => error);
        })
      );
  }
}
