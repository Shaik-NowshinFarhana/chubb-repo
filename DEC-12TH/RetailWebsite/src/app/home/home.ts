import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SearchBox } from '../search-box/search-box';
 // check your exact folder/file path


export interface PromoBanner{
  id:number;
  title:string;
  subtitle:string;
  ctaText:string;
  targetRoute:string;
}
export interface FeaturedTile{
  id:number;
  heading:string;
  imageUrl:string;
  linkLabel:string;
  categoryQuery:string;
  
}
export interface DealItem{
  id:number;
  title:string;
  price:number;
  originalPrice:number;
  imageUrl:string;
}

@Component({
  standalone: true,
  imports: [RouterLink,SearchBox],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  banners: PromoBanner[] = [
    {
      id: 1,
      title: 'Grand Season Electronics & Tech Sale',
      subtitle: 'Up to 50% off headphones, keyboards, smart accessories, and more.',
      ctaText: 'Shop Now',
      targetRoute: '/products'
    }
  ];

  featuredTiles: FeaturedTile[] = [
    {
      id: 1,
      heading: 'Audio & Headphones',
      imageUrl: 'https://placehold.co/280x180?text=Audio',
      linkLabel: 'Explore Audio',
      categoryQuery: 'Electronics'
    },
    {
      id: 2,
      heading: 'Workspace & Keyboards',
      imageUrl: 'https://placehold.co/280x180?text=Workspace',
      linkLabel: 'See Accessories',
      categoryQuery: 'Accessories'
    },
    {
      id: 3,
      heading: 'Everyday Home Essentials',
      imageUrl: 'https://placehold.co/280x180?text=Home',
      linkLabel: 'Browse Home',
      categoryQuery: 'Home'
    },
    {
      id: 4,
      heading: 'Top-Rated Deals',
      imageUrl: 'https://placehold.co/280x180?text=Deals',
      linkLabel: 'View All Products',
      categoryQuery: 'All'
    }
  ];

  todayDeals: DealItem[] = [
    {
      id: 1,
      title: 'Wireless Over-Ear Headphones',
      price: 2499,
      originalPrice: 4999,
      imageUrl: 'https://placehold.co/200x150?text=Deal+1'
    },
    {
      id: 2,
      title: 'Compact 75% Mechanical Keyboard',
      price: 3299,
      originalPrice: 4499,
      imageUrl: 'https://placehold.co/200x150?text=Deal+2'
    },
    {
      id: 3,
      title: '7-in-1 USB-C Hub Adapter',
      price: 1399,
      originalPrice: 2199,
      imageUrl: 'https://placehold.co/200x150?text=Deal+3'
    }
  ];
}
