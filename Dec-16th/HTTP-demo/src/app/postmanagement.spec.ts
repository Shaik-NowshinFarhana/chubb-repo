import { TestBed } from '@angular/core/testing';
import { Postmanagement } from './postmanagement';

describe('Postmanagement', () => {
  let service: Postmanagement;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Postmanagement);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
