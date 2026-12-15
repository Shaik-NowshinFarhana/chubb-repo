import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DelayTimer } from './delay-timer';

describe('DelayTimer', () => {
  let component: DelayTimer;
  let fixture: ComponentFixture<DelayTimer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DelayTimer],
    }).compileComponents();

    fixture = TestBed.createComponent(DelayTimer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
