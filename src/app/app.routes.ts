import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { ItemsList } from './items/items-list/items-list';
import { ItemDetails } from './items/item-details/item-details';
import { Login } from './pages/login/login';
import { Signup } from './pages/signup/signup';
import { Profile } from './pages/profile/profile';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: Home },
  { path: 'about', component: About },
  { path: 'items', component: ItemsList },
  { path: 'items/:id', component: ItemDetails },

  { path: 'login', component: Login },
  { path: 'signup', component: Signup },

  {
    path: 'profile',
    component: Profile,
    canActivate: [authGuard],
  },

  { path: '**', redirectTo: '' },
];



