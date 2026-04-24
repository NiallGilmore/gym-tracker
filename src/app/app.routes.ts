import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then(m => m.HomePage)
  },
  {
    path: 'plans',
    loadComponent: () => import('./plans/plans.page').then(m => m.PlansPage)
  },
  {
    path: 'workout/:id',
    loadComponent: () => import('./workout/workout.page').then(m => m.WorkoutPage)
  },
  {
    path: 'history',
    loadComponent: () => import('./history/history.page').then(m => m.HistoryPage)
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  }
];