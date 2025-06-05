import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { ProductService } from '../../../Services/product/product.service';
import { Product } from '../../../Models/product.model';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-product-details',
  imports: [
    NgIf
  ],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent {

  product! : Product;

  constructor(
    private productService: ProductService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.getProduct(id);
    } else {
      console.error('Product ID is missing in the route parameters.');
    }
  }

  getProduct(id: string) {
    this.productService.getProductById(id).subscribe({
      next: (product) => {
        this.product = product;
      },
      error: (err) => {
        console.error('Error fetching product details:', err);
      }
    });
  }

  update() {
    if (this.product) {
      this.router.navigate(['/product-update', this.product.id]);
    } else {
      console.error('Product ID is missing for editing.');
    }
  }
}
