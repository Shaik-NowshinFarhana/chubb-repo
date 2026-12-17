import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DebounceDemonstration } from './debounce-demonstration';

describe('DebounceDemonstration', () => {
  let component: DebounceDemonstration;
  let fixture: ComponentFixture<DebounceDemonstration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DebounceDemonstration],
    }).compileComponents();

    fixture = TestBed.createComponent(DebounceDemonstration);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
