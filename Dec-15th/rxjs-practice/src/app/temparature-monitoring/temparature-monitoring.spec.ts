import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TemparatureMonitoring } from './temparature-monitoring';

describe('TemparatureMonitoring', () => {
  let component: TemparatureMonitoring;
  let fixture: ComponentFixture<TemparatureMonitoring>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemparatureMonitoring],
    }).compileComponents();

    fixture = TestBed.createComponent(TemparatureMonitoring);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
