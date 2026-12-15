import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DynamicPriceChangingFilter } from './dynamic-price-changing-filter';

describe('DynamicPriceChangingFilter', () => {
  let component: DynamicPriceChangingFilter;
  let fixture: ComponentFixture<DynamicPriceChangingFilter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DynamicPriceChangingFilter],
    }).compileComponents();

    fixture = TestBed.createComponent(DynamicPriceChangingFilter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
