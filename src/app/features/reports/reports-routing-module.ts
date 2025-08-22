import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Layout } from '../../layout/layout/layout';
import { Reports } from './reports/reports';

const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', component: Reports }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReportsRoutingModule { }
