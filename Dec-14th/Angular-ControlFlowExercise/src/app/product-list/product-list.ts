// src/app/product-list/product-list.ts
import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [RouterLink, CurrencyPipe], // <-- Add CurrencyPipe if needed for future use
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {

  products=[
    {id:101,name:'Laptop',stock:10},
    {id:102,name:'Mouse',stock:0},
    {id:103,name:'Keyboard',stock:3},
    {id:104,name:'Monitor',stock:15}
  ];
 
}
