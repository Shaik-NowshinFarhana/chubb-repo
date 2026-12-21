import { Component, inject } from '@angular/core';
import { Discount } from '../discount';
@Component({
  imports: [],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})

export class Product {
  productprice=2000;
  private discount=inject(Discount);
  finalPrice:number|null=null;
calculateFinalPrice(): number {
    const discount = this.discount.getDiscountpercentage();
    this.finalPrice=this.productprice - (this.productprice * discount) / 100;
    return this.finalPrice;
  }
  
}
