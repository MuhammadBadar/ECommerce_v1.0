import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { ProductVM } from '../models/product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private http = inject(HttpClient);

  //  private apiUrl = 'https://localhost:7001/api/customers';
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

}
