import { Service } from '@angular/core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CalculatorComponent {
    
    calculateSum(a:number,b:number):number{
        return a + b;
    }
    calculateDifference(a:number,b:number):number{
        return a - b;
    }
    calculateProduct(a:number,b:number):number{
        return a * b;
    }   
    calculateQuotient(a:number,b:number):number{
          return b !== 0 ? a / b : 0;
    }   
}
