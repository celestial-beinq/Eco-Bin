import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { SignInComponent } from './pages/auth/sign-in/sign-in.component';
import { SignUpComponent } from './pages/auth/sign-up/sign-up.component';
import { AdminDashboardComponent } from './pages/admin/admin-dashboard.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'EcoBin | Waste Management & Recycling' },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about.component').then((m) => m.AboutComponent),
    title: 'About | EcoBin',
  },
  {
    path: 'services',
    loadComponent: () => import('./pages/services/services.component').then((m) => m.ServicesComponent),
    title: 'Services | EcoBin',
  },
  {
    path: 'recycling',
    loadComponent: () => import('./pages/recycling/recycling.component').then((m) => m.RecyclingComponent),
    title: 'Recycling | EcoBin',
  },
  {
    path: 'how-it-works',
    loadComponent: () => import('./pages/how-it-works/how-it-works.component').then((m) => m.HowItWorksComponent),
    title: 'How It Works | EcoBin',
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact.component').then((m) => m.ContactComponent),
    title: 'Contact | EcoBin',
  },
  { path: 'sign-in', component: SignInComponent, title: 'Sign In | EcoBin LGA Waste Network' },
  { path: 'sign-up', component: SignUpComponent, title: 'Create Account | EcoBin LGA Waste Network' },
  { path: 'admin', component: AdminDashboardComponent, title: 'Operations Console | EcoBin Municipal Waste Network' },
  { path: 'dashboard', redirectTo: 'admin', pathMatch: 'full' },
  { path: 'login', redirectTo: 'sign-in', pathMatch: 'full' },
  { path: 'register', redirectTo: 'sign-up', pathMatch: 'full' },
  { path: '**', redirectTo: '' }
];
