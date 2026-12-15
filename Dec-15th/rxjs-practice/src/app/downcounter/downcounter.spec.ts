import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Downcounter } from './downcounter';

describe('Downcounter', () => {
  let component: Downcounter;
  let fixture: ComponentFixture<Downcounter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Downcounter],
    }).compileComponents();

    fixture = TestBed.createComponent(Downcounter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
