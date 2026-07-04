import { Routes } from '@angular/router';
import { HeroComponent } from './hero/hero';
import { CategoriesComponent } from './categories/categories';
import { ProductsComponent } from './products/products';
import { ContactComponent } from './contact/contact';

export const routes: Routes = [
  {
    path: '',
    component: HeroComponent,
  },
  {
    path: 'products',
    component: ProductsComponent,
  },
  {
    path: 'categories',
    component: CategoriesComponent,
  },
  {
    path: 'contact',
    component: ContactComponent,
  },
];
