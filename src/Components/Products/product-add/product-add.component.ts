import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../../../Models/product.model';
import { ProductService } from '../../../Services/product/product.service';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-product-add',
  imports: [
    ReactiveFormsModule,
    NgIf
  ],
  templateUrl: './product-add.component.html',
  styleUrl: './product-add.component.css'
})
export class ProductAddComponent {

  monForm : FormGroup;

  constructor(
    private productService : ProductService,
    private router : Router,
    private fb : FormBuilder
  ){
    this.monForm = this.fb.group({
      name: ['',[Validators.required, Validators.minLength(3)]],
      price: [0,[Validators.required, Validators.min(0)]],
      stock: [0,[Validators.required, Validators.min(0)]],
      description: ['',[Validators.required, Validators.minLength(10)]],
      imageUrl: ['']
    });
  }

  add(){
    if(this.monForm.valid){

      const product : Product = {
        id: '',
        name: this.monForm.value.name,
        price: this.monForm.value.price,
        stock: this.monForm.value.stock,
        description: this.monForm.value.description,
        imageUrl: this.monForm.value.imageUrl
      }


      this.productService.addProduct(product).subscribe({
        next: (product) => {
          this.router.navigate(['/products']);
        },
        error: (err) => {
          console.error('Error adding product:', err);
        }
      });
    }
    else{
      this.monForm.markAllAsTouched();
    }
  }


}
