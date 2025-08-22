import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  {
    path: 'login',
    loadChildren: () => import('./features/auth/auth-module').then(m => m.AuthModule)
  },
  { path: 'home', canActivate: [authGuard], loadChildren: () => import('./features/home/home-module').then(m => m.HomeModule) },
  { path: 'dashboard', canActivate: [authGuard], loadChildren: () => import('./features/dashboard/dashboard-module').then(m => m.DashboardModule) },
  { path: 'equipment', canActivate: [authGuard], loadChildren: () => import('./features/equipment/equipment-module').then(m => m.EquipmentModule) },
  { path: 'checklists', canActivate: [authGuard], loadChildren: () => import('./features/checklists/checklists-module').then(m => m.ChecklistsModule) },
  { path: 'reports', canActivate: [authGuard], loadChildren: () => import('./features/reports/reports-module').then(m => m.ReportsModule) },
  { path: '**', redirectTo: 'login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
