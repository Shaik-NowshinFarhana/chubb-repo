import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductService } from '../product';
import { Product } from '../product.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './product-form.html',
})
export class ProductForm implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly productService = inject(ProductService);

  form = this.fb.nonNullable.group({
    title: ['', Validators.required],
    category: ['', Validators.required],
    price: [0.01, [Validators.required, Validators.min(0.01)]],
    stock: [0, [Validators.required, Validators.min(0)]],
    thumbnail: ['', [Validators.required, Validators.pattern(/^https?:\/\/.+/i)]],
    description: ['', Validators.required],
  });

  isEditMode = false;
  productId = 0;
  saving = false;
  errorMessage = '';

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.productId = Number(idParam);
      this.productService.getById(this.productId).subscribe({
        next: (product) => {
          this.form.patchValue({
            title: product.title,
            category: product.category,
            price: product.price,
            stock: product.stock,
            thumbnail: product.thumbnail,
            description: product.description,
          });
        },
        error: () => {
          this.errorMessage = 'Could not load product for editing.';
        },
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid || this.saving) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving = true;
    this.errorMessage = '';
    const value = this.form.getRawValue();

    if (this.isEditMode) {
      const payload: Product = { id: this.productId, ...value };
      this.productService.update(this.productId, payload).subscribe({
        next: () => this.router.navigate(['/products']),
        error: () => {
          this.errorMessage = 'Failed to update product.';
          this.saving = false;
        },
      });
    } else {
      this.productService.create(value).subscribe({
        next: () => this.router.navigate(['/products']),
        error: () => {
          this.errorMessage = 'Failed to create product.';
          this.saving = false;
        },
      });
    }
  }
}