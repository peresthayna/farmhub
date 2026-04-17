import { Crop } from './../model/Crop';
import { Routes } from '@angular/router';
import { Landing } from '../components/landing/landing';
import { Login } from '../components/login/login';
import { Register } from '../components/register/register';
import { Home } from '../components/home/home';
import { authGuard } from '../core/guards/auth.guard';
import { Dashboard } from '../components/dashboard/dashboard';
import { FieldList } from '../components/field/field/field';
import { CropList } from '../components/crop/crop/crop';
import { InventoryList } from '../components/inventory/inventory/inventory';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  {
    path: 'home',
    component: Home,
    canActivate: [authGuard],
    children: [
      { path: '', component: Dashboard },
      { path: 'farm', loadChildren: () => import('../components/farm/farm.routes').then(m => m.FARM_ROUTES) },
      { path: 'field', component: FieldList },
      { path: 'crop', component: CropList },
      { path: 'inventory', component: InventoryList },
    ],
  },
  { path: '', component: Landing, pathMatch: 'full' },
  { path: '**', redirectTo: '' },
];
