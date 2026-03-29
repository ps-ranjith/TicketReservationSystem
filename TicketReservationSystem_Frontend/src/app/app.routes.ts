import { Routes } from '@angular/router';
import { authGuard } from '../core/guards/auth.guard';
import { adminGuard } from '../core/guards/admin.guard';

export const routes: Routes = [
  // Public route
  {
    path: 'login',
    loadComponent: () => import('./login/login').then(m => m.LoginComponent)
  },

  // Default → home (still requires login)
  {
    path: '',
    loadComponent: () => import('./home/home').then(m => m.HomeComponent),
    pathMatch: 'full',
    canActivate: [authGuard]
  },

  // View tickets → ADMIN + USER
  {
    path: 'ticket',
    loadComponent: () => import('./ticket/ticket').then(m => m.TicketComponent),
    canActivate: [authGuard]
  },

  // Create ticket → ADMIN only
  {
    path: 'ticket/create',
    loadComponent: () => import('./ticketform/ticketform').then(m => m.Ticketform),
    canActivate: [adminGuard]
  },

  // Edit ticket → ADMIN only
  {
    path: 'ticket/edit/:id',
    loadComponent: () => import('./ticketform/ticketform').then(m => m.Ticketform),
    canActivate: [adminGuard]
  },

  // Fallback
  {
    path: '**',
    redirectTo: ''
  }
];
