import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DynamicPriceChanging } from './dynamic-price-changing';

describe('DynamicPriceChanging', () => {
  let component: DynamicPriceChanging;
  let fixture: ComponentFixture<DynamicPriceChanging>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DynamicPriceChanging],
    }).compileComponents();

    fixture = TestBed.createComponent(DynamicPriceChanging);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
