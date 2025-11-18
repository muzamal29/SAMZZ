// crud-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Add } from '../add/add';
import { Dashboard } from '../dashboard/dashboard';
import { Edit } from '../edit/edit';
import { Userdetail } from '../userdetail/userdetail';
import { AddUser } from '../add-user/add-user';
import { Report } from '../report/report';
import { AuthGuard } from '../guards/auth-guard';
import { DeactivateGuard } from '../guards/deactivate-guard';
const routes: Routes = [
  { path: '', component: Add, canDeactivate: [DeactivateGuard] },    
  { path: 'dashboard', component: Dashboard, canActivate: [AuthGuard] },
  { path: 'userdetail', component: Userdetail },
  { path: 'report/:id', component: Report },
  { path: 'add-user', component: AddUser },
  { path: 'edit/:id', component: Edit }  
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CrudRoutingModule { }
