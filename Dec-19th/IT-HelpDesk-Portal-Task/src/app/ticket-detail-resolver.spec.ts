import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';
import { ticketDetailResolver } from './ticket-detail-resolver';

describe('ticketDetailResolver', () => {
  const executeResolver: ResolveFn<boolean> = (...resolverParameters) =>
    TestBed.runInInjectionContext(() => ticketDetailResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
