import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskOnOperations } from './task-on-operations';

describe('TaskOnOperations', () => {
  let component: TaskOnOperations;
  let fixture: ComponentFixture<TaskOnOperations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskOnOperations],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskOnOperations);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
