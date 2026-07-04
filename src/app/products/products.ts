import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductCardComponent } from './product-card/product-card';
import { Product } from '../models/product';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class ProductsComponent {
  products: Product[] = [
    {
      id: 1,
      title: 'Nike Running Shoes',
      image: 'https://picsum.photos/300?1',
      price: 3999,
      oldPrice: 4999,
      rating: 4.5,
    },
    {
      id: 2,
      title: 'Smart Watch',
      image: 'https://picsum.photos/300?2',
      price: 2999,
      oldPrice: 3999,
      rating: 4.3,
    },
    {
      id: 3,
      title: 'Wireless Headphones',
      image: 'https://picsum.photos/300?3',
      price: 1999,
      oldPrice: 2599,
      rating: 4.7,
    },
    {
      id: 4,
      title: 'Laptop Backpack',
      image: 'https://picsum.photos/300?4',
      price: 1499,
      oldPrice: 1999,
      rating: 4.4,
    },
    {
      id: 5,
      title: 'Gaming Mouse',
      image: 'https://picsum.photos/300?5',
      price: 999,
      oldPrice: 1499,
      rating: 4.6,
    },
    {
      id: 6,
      title: 'Bluetooth Speaker',
      image: 'https://picsum.photos/300?6',
      price: 2499,
      oldPrice: 2999,
      rating: 4.5,
    },
    {
      id: 7,
      title: "Men's T-Shirt",
      image: 'https://picsum.photos/300?7',
      price: 799,
      oldPrice: 1199,
      rating: 4.2,
    },
    {
      id: 8,
      title: "Women's Handbag",
      image: 'https://picsum.photos/300?8',
      price: 1899,
      oldPrice: 2499,
      rating: 4.8,
    },
  ];
}
