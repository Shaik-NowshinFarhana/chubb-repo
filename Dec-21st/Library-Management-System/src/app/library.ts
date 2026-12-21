import { Injectable } from '@angular/core';
@Injectable({
  providedIn: 'root'
})
export class Library {
  private books:string[]=Array.from({length: 50}, (_, i) => `Book${i+1}`);
  getAvailableBooks(books :string[]): number {
    return this.books.length;
  }
 addBooks(quantity: number, books: string[] = this.books): number {
    if (quantity <= 0) {
      throw new Error('Quantity must be greater than 0');
    }
    for (let i = 0; i < quantity; i++) {
      books.push(`Book ${books.length + 1}`);
    }
    return books.length;
}
borrowBooks(quantity: number, books: string[] = this.books): number {
    if (quantity <= 0) {
      throw new Error('Quantity must be greater than 0');
    }
    if (quantity > books.length) {
      throw new Error('Not enough books available to borrow');
    }
    books.splice(books.length - quantity, quantity);
    return books.length;
}
returnBooks(quantity: number, books: string[] = this.books): number {
    if (quantity <= 0) {
      throw new Error('Quantity must be greater than 0');
    }
    for (let i = 0; i < quantity; i++) {
      books.push(`Returned Book ${books.length + 1}`);
    }
    return books.length;
  }
isAvailable(quantity: number, books: string[] = this.books): boolean {
    if (quantity < 0) {
      return false;
    }
    return books.length >= quantity;
  }

}