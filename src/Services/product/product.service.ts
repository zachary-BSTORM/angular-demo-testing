import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Product } from '../../Models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiUrl = 'http://localhost:3000/products'

  constructor(
    private http : HttpClient
  ) { }

  
  addProduct(product : Product){
    product.id = crypto.randomUUID();
    return this.http.post<Product>(this.apiUrl, product);
  }
  
  getProducts() {
    return this.http.get<Product[]>(this.apiUrl);
  }

  getProductById(id: string) {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

  updateProduct(product: Product) {
    return this.http.put<Product>(`${this.apiUrl}/${product.id}`, product);
  }

  deleteProduct(id: string) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }


}
