import { Component } from '@angular/core';
import { of, map,filter } from 'rxjs';
@Component({
  imports: [],
  selector: 'app-dynamic-price-changing-filter',
  styleUrl: './dynamic-price-changing-filter.css',
  templateUrl: './dynamic-price-changing-filter.html',
})
export class DynamicPriceChangingFilter {



  startObservable() {

    let observable = of(100, 200, 300, 400);

    observable.pipe( // attach operators to the observable using pipe

      filter(value=>value%2===0)

    ).subscribe(value => {

      console.log(value);

    });

  }


}
