import { TestBed } from '@angular/core/testing';
import { Library } from './library';
describe('Library', () => {
  let service: Library;
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Library);
  });

  it('1.should return the intitial count of available books -50', () => {
    expect(service.getAvailableBooks([])).toBe(50);
  });
it('2.should add 10 books correctly', () => {
  expect(service.addBooks(10)).toBe(60);
  expect(service.getAvailableBooks([])).toBe(60);
});
  it('3.should borrow books correctly', () => {
    expect(service.borrowBooks(5)).toBe(45);
    expect(service.getAvailableBooks([])).toBe(45);
  });

  it('4.should reject borrowing 60 books and keep count at 50', () => {
    expect(() => service.borrowBooks(60)).toThrowError();
    expect(service.getAvailableBooks([])).toBe(50);
  });

    it('5.should borrow 10 books and return 5, resulting in 45', () => {
    service.borrowBooks(10);
    const remaining = service.returnBooks(5);
    expect(remaining).toBe(45);
    expect(service.getAvailableBooks([])).toBe(45);
  });

  it('6.should return true when checking availability of 20 books', () => {
    expect(service.isAvailable(20)).toBe(true);
  });

  it('7. should return false when checking availability of 100 books', () => {
    expect(service.isAvailable(100)).toBe(false);
  });

  it('8. should reject adding a negative quantity and keep count at 50', () => {
    expect(() => service.addBooks(-5)).toThrowError();
    expect(service.getAvailableBooks([])).toBe(50);
  });
 
});
