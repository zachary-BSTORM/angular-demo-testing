import { Component } from '@angular/core';
import { Product } from '../../../Models/product.model';
import { ProductService } from '../../../Services/product/product.service';
import { Router } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-product-list',
  imports: [
    NgFor,
    NgIf
  ],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {

  products : Product[] = []

  constructor(
    private productService : ProductService,
    private router : Router
  ){}

  ngOnInit() {
    this.getProducts();
  }

  getProducts() {
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products = products;
      },
      error: (err) => {
        console.error('Error fetching products:', err);
      }
    });
  }

  details( id : string){
    this.router.navigate(['/product-details', id]);
  }

  addProduct(){
    this.router.navigate(['/product-add']);
  }


}
