import { Routes } from '@angular/router';
import { AboutComponent } from './pages/about/about.component';
import { ServicesComponent } from './pages/services/services.component';
import { RecyclingComponent } from './pages/recycling/recycling.component';
import { HowItWorksComponent } from './pages/how-it-works/how-it-works.component';
import { ContactComponent } from './pages/contact/contact.component';
import { HomeComponent } from './pages/home/home.component';
import { SignInComponent } from './pages/auth/sign-in/sign-in.component';
import { SignUpComponent } from './pages/auth/sign-up/sign-up.component';
import { AccountComponent } from './pages/account/account.component';
import { adminGuard, customerGuard, dashboardResolver } from './shared/auth';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'EcoBin | Waste Management & Recycling' },
  {
    path: 'about',
    component: AboutComponent,
    title: 'About | EcoBin',
  },
  {
    path: 'services',
    component: ServicesComponent,
    title: 'Services | EcoBin',
  },
  {
    path: 'recycling',
    component: RecyclingComponent,
    title: 'Recycling | EcoBin',
  },
  {
    path: 'how-it-works',
    component: HowItWorksComponent,
    title: 'How It Works | EcoBin',
  },
  {
    path: 'contact',
    component: ContactComponent,
    title: 'Contact | EcoBin',
  },
  { path: 'sign-in', component: SignInComponent, title: 'Sign In | EcoBin LGA Waste Network' },
  { path: 'sign-up', component: SignUpComponent, title: 'Create Account | EcoBin LGA Waste Network' },
  { path: 'account', component: AccountComponent, canActivate: [customerGuard], title: 'Your Account | EcoBin' },
  {
    path: 'admin',
    loadComponent: () =>
      import('./pages/admin/admin-dashboard.component').then(m => m.AdminDashboardComponent),
    canActivate: [adminGuard],
    resolve: { dashboard: dashboardResolver },
    title: 'Operations Console | EcoBin Municipal Waste Network'
  },
  { path: 'dashboard', redirectTo: 'admin', pathMatch: 'full' },
  { path: 'login', redirectTo: 'sign-in', pathMatch: 'full' },
  { path: 'register', redirectTo: 'sign-up', pathMatch: 'full' },
  { path: '**', redirectTo: '' }
];
