import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Discount {
  getDiscountpercentage(): number {
    return 10;
  }
}