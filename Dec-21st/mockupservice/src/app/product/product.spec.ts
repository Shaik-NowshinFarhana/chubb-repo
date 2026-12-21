import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Product } from './product';
import { Discount } from '../discount';
import {vi} from 'vitest';

describe('Product', () => {
  let component: Product;
  let fixture: ComponentFixture<Product>;


  const mockDiscountService = {
    getDiscountpercentage: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    await TestBed.configureTestingModule({
      imports: [Product],
      providers: [
        {
          provide: Discount,
          useValue: mockDiscountService,
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Product);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });



  it('1.10% mock discount', () => {
    mockDiscountService.getDiscountpercentage.mockReturnValue(10);
    const finalprice=component.calculateFinalPrice();
    expect(finalprice).toBe(1800); 
  });

it('2. 25% mock discount ',()=>{
  mockDiscountService.getDiscountpercentage.mockReturnValue(25);
  const finalprice=component.calculateFinalPrice();
  expect(finalprice).toBe(1500); 
})

it('3.no discount ',()=>{
  mockDiscountService.getDiscountpercentage.mockReturnValue(0);
  const finalprice=component.calculateFinalPrice();
  expect(finalprice).toBe(2000); 
})

it('4. 50%  mockdiscount ',()=>{
  mockDiscountService.getDiscountpercentage.mockReturnValue(50);
  const finalprice=component.calculateFinalPrice();
  expect(finalprice).toBe(1000); 
})

it('5. 100% mock discount', () => {
  mockDiscountService.getDiscountpercentage.mockReturnValue(100);
  const finalprice = component.calculateFinalPrice();
  expect(finalprice).toBe(0); 
});

});
