import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BehaviourSubject } from './behaviour-subject';

describe('BehaviourSubject', () => {
  let component: BehaviourSubject;
  let fixture: ComponentFixture<BehaviourSubject>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BehaviourSubject],
    }).compileComponents();

    fixture = TestBed.createComponent(BehaviourSubject);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
