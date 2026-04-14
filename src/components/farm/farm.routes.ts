import { Routes } from '@angular/router';

export const FARM_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./farm-list/farm-list').then(m => m.FarmList)
  }
]
