import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'discountpipe',
  standalone: true
})
export class DiscountpipePipe implements PipeTransform {
  transform(price:number,discount:number=10): number{
    if (price === null || price === undefined || price < 0) {
      return 0;
    }

    const discountAmount = (price * discount) / 100;
    return price - discountAmount;
  }
  
}
