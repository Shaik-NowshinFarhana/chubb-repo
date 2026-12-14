import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContactUs } from '../contact-us/contact-us';
export interface StoreHighlight {
  id: number;
  label: string;
  value: string;
  description: string;
}

export interface CoreValue {
  id: number;
  title: string;
  summary: string;
}

@Component({
  selector: 'app-about-us',
  standalone: true,
  imports: [RouterLink, ContactUs],
  templateUrl: './about-us.html',
  styleUrl: './about-us.css'
})

export class AboutUs {
  storeName = 'ShopEase Retail';
  tagline = 'Everyday essentials, curated electronics, and reliable doorstep delivery.';

  missionText =
    'Our mission is to make online shopping simple, transparent, and dependable by pairing quality products with clear pricing and responsive support.';

  highlights: StoreHighlight[] = [
    {
      id: 1,
      label: 'Curated Catalog',
      value: '500+ Items',
      description: 'Handpicked electronics, workspace gear, and everyday home picks.'
    },
    {
      id: 2,
      label: 'Customer Satisfaction',
      value: '4.6 ★',
      description: 'Rated by shoppers for fast dispatch and honest product listings.'
    },
    {
      id: 3,
      label: 'Support Turnaround',
      value: '< 24 hrs',
      description: 'Direct assistance whenever you reach out through our Contact Us form.'
    }
  ];

  coreValues: CoreValue[] = [
    {
      id: 1,
      title: 'Quality First',
      summary: 'Every listed item is checked for practical everyday value and clear specifications.'
    },
    {
      id: 2,
      title: 'Transparent Pricing',
      summary: 'Upfront prices and discount comparisons with no hidden surprises at checkout.'
    },
    {
      id: 3,
      title: 'Customer-Centric Support',
      summary: 'Easy navigation across products, clear order info, and helpful support channels.'
    }
  ];
}