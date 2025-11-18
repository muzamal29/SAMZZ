import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Register } from './register/register';
import { ForgotPasswordComponent } from './forgot-password/forgot-password'; 
import { LoadGuard } from './guards/load-guard';
import { MatchGuard } from './guards/match-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: Login },
  { path: 'register', component: Register },

  { path: 'forgot-password', component: ForgotPasswordComponent },

  {
    path: 'crud',
    loadChildren: () =>
      import('./crud.module/crud.module-module').then((m) => m.CrudModule),
    canLoad: [LoadGuard],
     canMatch: [MatchGuard]
  },

  { path: '**', redirectTo: 'login' },
];
