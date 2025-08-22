import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Layout } from '../../layout/layout/layout';
import { Equipment } from './equipment/equipment';

const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', component: Equipment }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EquipmentRoutingModule { }
