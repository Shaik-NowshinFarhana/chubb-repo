import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface Product{
  id:number;
  title:string;
  brand:string;
  category:string;
  price:number;
  description:string;
  originalPrice:number;
  rating:number;
  imageUrl:string;
  inStock:boolean;
  deliveryInfo:string;
  reviewCount:number
}

@Component({
  imports: [RouterLink],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
  selectedCategory='All';
  products:Product[]=[
  {
   id: 1,
      title: 'Noise Cancelling Wireless Over-Ear Headphones with 40h Battery',
      brand: 'SoundPulse',
      category: 'Electronics',
      price: 2499,
      originalPrice: 4999,
      rating: 4.4,
      reviewCount: 1842,
      imageUrl: 'https://placehold.co/300x220?text=Headphones',
      inStock: true,
      deliveryInfo: 'FREE delivery by Tomorrow',
      description: 'Deep bass, active noise cancellation, fast USB-C charging, and plush memory-foam ear cups.'
    },
    {
      id: 2,
      title: 'Mechanical Gaming & Coding Keyboard (Compact 75%, Hot-Swappable)',
      brand: 'KeyCraft',
      category: 'Accessories',
      price: 3299,
      originalPrice: 4499,
      rating: 4.6,
      reviewCount: 920,
      imageUrl: 'https://placehold.co/300x220?text=Keyboard',
      inStock: true,
      deliveryInfo: 'FREE delivery in 2 days',
      description: 'Tactile switches, crisp keycaps, and detachable braided cable for everyday desk setups.'
    },
    {
      id: 3,
      title: '7-in-1 Aluminum USB-C Hub with 4K HDMI & 100W PD Charging',
      brand: 'PortMax',
      category: 'Accessories',
      price: 1399,
      originalPrice: 2199,
      rating: 4.2,
      reviewCount: 540,
      imageUrl: 'https://placehold.co/300x220?text=USB-C+Hub',
      inStock: false,
      deliveryInfo: 'Currently unavailable',
      description: 'Expands a single USB-C port into HDMI, USB-A, SD/microSD slots, and pass-through power.'
    },
    {
      id: 3,
      title: '7-in-1 Aluminum USB-C Hub with 4K HDMI & 100W PD Charging',
      brand: 'PortMax',
      category: 'Accessories',
      price: 1399,
      originalPrice: 2199,
      rating: 4.2,
      reviewCount: 540,
      imageUrl: 'https://placehold.co/300x220?text=USB-C+Hub',
      inStock: false,
      deliveryInfo: 'Currently unavailable',
      description: 'Expands a single USB-C port into HDMI, USB-A, SD/microSD slots, and pass-through power.'
    },
    {
      id: 3,
      title: '7-in-1 Aluminum USB-C Hub with 4K HDMI & 100W PD Charging',
      brand: 'PortMax',
      category: 'Accessories',
      price: 1399,
      originalPrice: 2199,
      rating: 4.2,
      reviewCount: 540,
      imageUrl: 'https://placehold.co/300x220?text=USB-C+Hub',
      inStock: false,
      deliveryInfo: 'Currently unavailable',
      description: 'Expands a single USB-C port into HDMI, USB-A, SD/microSD slots, and pass-through power.'
    },
    {
      id: 3,
      title: '7-in-1 Aluminum USB-C Hub with 4K HDMI & 100W PD Charging',
      brand: 'PortMax',
      category: 'Accessories',
      price: 1399,
      originalPrice: 2199,
      rating: 4.2,
      reviewCount: 540,
      imageUrl: 'https://placehold.co/300x220?text=USB-C+Hub',
      inStock: false,
      deliveryInfo: 'Currently unavailable',
      description: 'Expands a single USB-C port into HDMI, USB-A, SD/microSD slots, and pass-through power.'
    }
  ];


filterByCategory(category: string) {
  this.selectedCategory=category;
}

get filteredProducts(): Product[] {
  if(this.selectedCategory === 'All') {
    return this.products;
}
return this.products.filter(item => item.category === this.selectedCategory);
}
};