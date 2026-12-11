import { TestBed } from '@angular/core/testing';
import { CalculatorComponent } from './calculator-component';

describe('CalculatorComponent', () => {
  let service: CalculatorComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CalculatorComponent);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
