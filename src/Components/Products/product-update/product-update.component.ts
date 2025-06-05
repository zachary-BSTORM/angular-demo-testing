import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { ProductService } from '../../../Services/product/product.service';
import { Product } from '../../../Models/product.model';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-product-update',
  imports: [
    ReactiveFormsModule,
    NgIf
  ],
  templateUrl: './product-update.component.html',
  styleUrl: './product-update.component.css'
})
export class ProductUpdateComponent {

  product! : Product;

   monForm : FormGroup;
   
  constructor(
    private productService: ProductService,
    private router: Router,
    private route: ActivatedRoute,
    private fb: FormBuilder
  ) {

        const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.getProduct(id);
    } else {
      console.error('Product ID is missing in the route parameters.');
    }
    this.monForm = this.fb.group({
  name: ['',[Validators.required, Validators.minLength(3)]],
  price: [0,[Validators.required, Validators.min(0)]],
  stock: [0,[Validators.required, Validators.min(0)]],
  description: ['',[Validators.required, Validators.minLength(10)]],
  imageUrl: ['']
});

  }


  getProduct(id: string) {
    this.productService.getProductById(id).subscribe({
      next: (product) => {
        this.product = product;
        this.monForm.patchValue({
          name: this.product.name,
          price: this.product.price,
          stock: this.product.stock,
          description: this.product.description,
          imageUrl: this.product.imageUrl
        });
        console.log('Product fetched successfully:', this.product);
      },
      error: (err) => {
        console.error('Error fetching product details:', err);
      }
    });
  }

  update() {
    if (this.monForm.valid) {
      this.product = {
        ...this.product,
        ...this.monForm.value
      };

      this.productService.updateProduct(this.product).subscribe({
        next: () => {
          console.log('Product updated successfully');
          this.router.navigate(['/products']);
        },
        error: (err) => {
          console.error('Error updating product:', err);
        }
      })
  }
  else{
    this.monForm.markAllAsTouched();
  }
}

delete(){
  this.productService.deleteProduct(this.product.id).subscribe({
    next: () => {
      console.log('Product deleted successfully');
      this.router.navigate(['/products']);
    }
    , error: (err) => {
      console.error('Error deleting product:', err);
    }
  });
}

}
