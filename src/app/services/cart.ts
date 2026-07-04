import { Injectable, signal } from '@angular/core';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  cartItems = signal<Product[]>([]);

  addToCart(product: Product) {
    this.cartItems.update((items) => [...items, product]);
  }

  removeFromCart(id: number) {
    this.cartItems.update((items) => items.filter((item) => item.id !== id));
  }

  clearCart() {
    this.cartItems.set([]);
  }
}
