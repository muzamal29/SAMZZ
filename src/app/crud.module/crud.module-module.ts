import { NgModule, Pipe } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CrudRoutingModule } from '../crud-routing.module/crud-routing.module-module';
import { Add } from '../add/add';
import { Dashboard } from '../dashboard/dashboard';
import { Edit } from '../edit/edit';
import { FormsModule } from '@angular/forms';
import { FilterPipe } from '../pipes/filter.pipe';
import { NgxPaginationModule } from 'ngx-pagination';
import { RouterModule } from '@angular/router';

@NgModule({
   
  
  imports: [
    CommonModule,
    CrudRoutingModule,
    FormsModule,
    Dashboard,     
    Add,          
    Edit,          
    NgxPaginationModule,
    RouterModule,
    FilterPipe
  ]
})
export class CrudModule {}
