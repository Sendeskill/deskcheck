import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Layout } from '../../layout/layout/layout';
import { Checklists } from './checklists/checklists';

const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', component: Checklists }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ChecklistsRoutingModule { }
