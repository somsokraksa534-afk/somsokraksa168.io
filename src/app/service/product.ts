import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Product {
  api = "https://dummyjson.com/products";
  constructor(private http: HttpClient) {}

  getProducts(limit: number=200): Observable<any>{
    return this.http.get<any>(`${this.api}?limit=${limit}`);
  }
}
