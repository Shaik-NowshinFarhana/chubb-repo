import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ResultSummary } from './result-summary';

describe('ResultSummary', () => {
  let component: ResultSummary;
  let fixture: ComponentFixture<ResultSummary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResultSummary],
    }).compileComponents();

    fixture = TestBed.createComponent(ResultSummary);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
