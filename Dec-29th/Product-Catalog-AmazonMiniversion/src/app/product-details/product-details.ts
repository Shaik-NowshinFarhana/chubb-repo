import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Product } from '../product.model';
import { ProductService } from '../product';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, RouterLink],
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly productService = inject(ProductService);

  product = signal<Product | null>(null);
  loading = signal(false);
  errorMessage = signal('');

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      this.errorMessage.set('Invalid product ID.');
      return;
    }

    this.loading.set(true);
    this.productService.getById(id).subscribe({
      next: (data) => {
        this.product.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.errorMessage.set(
          err.status === 404 ? `Product ${id} was not found.` : 'Failed to load product details.'
        );
        this.loading.set(false);
      },
    });
  }

  onDelete(): void {
    const current = this.product();
    if (!current) return;
    this.productService.delete(current.id).subscribe({
      next: () => this.router.navigate(['/products']),
      error: () => this.errorMessage.set('Failed to delete product.'),
    });
  }
}