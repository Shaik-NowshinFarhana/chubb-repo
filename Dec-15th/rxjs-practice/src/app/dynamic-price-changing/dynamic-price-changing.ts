import { Component } from '@angular/core';
import { of, map } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-dynamic-price-changing',
  styleUrl: './dynamic-price-changing.css',
  templateUrl: './dynamic-price-changing.html',
})
export class DynamicPriceChanging {


  startObservable() {

    let observable = of(100, 200, 300, 400);

    observable.pipe( // attach operators to the observable using pipe

      map(price => price + price * 0.18)

    ).subscribe(value => {

      console.log(value);

    });

  }

}