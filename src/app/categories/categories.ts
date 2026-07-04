import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Category {
  id: number;
  name: string;
  icon: string;
}

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class CategoriesComponent {
  selectedCategory = '';

  categories: Category[] = [
    { id: 1, name: 'Electronics', icon: '📱' },
    { id: 2, name: 'Fashion', icon: '👕' },
    { id: 3, name: 'Shoes', icon: '👟' },
    { id: 4, name: 'Beauty', icon: '💄' },
    { id: 5, name: 'Furniture', icon: '🛋' },
    { id: 6, name: 'Watches', icon: '⌚' },
    { id: 7, name: 'Gadgets', icon: '🎧' },
    { id: 8, name: 'Bags', icon: '👜' },
  ];

  selectCategory(category: Category) {
    this.selectedCategory = category.name;
  }
}
