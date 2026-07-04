import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CartService } from '../services/cart';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class HeaderComponent {
  constructor(public cartService: CartService) {}

  get cartCount() {
    return this.cartService.cartItems().length;
  }

  searchText = '';

  isMenuOpen = false;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  searchProduct() {
    if (this.searchText.trim()) {
      alert(`Searching for: ${this.searchText}`);
    }
  }

  showCart() {
    console.log(this.cartService.cartItems());
  }
}
