import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OnDestroyDemo } from './on-destroy-demo';

describe('OnDestroyDemo', () => {
  let component: OnDestroyDemo;
  let fixture: ComponentFixture<OnDestroyDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OnDestroyDemo],
    }).compileComponents();

    fixture = TestBed.createComponent(OnDestroyDemo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
