import { TestBed } from '@angular/core/testing';
import { Policyservices } from './policyservices';

describe('Policyservices', () => {
  let service: Policyservices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Policyservices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
