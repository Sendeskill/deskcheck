import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzTabsModule } from 'ng-zorro-antd/tabs';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NgApexchartsModule } from 'ng-apexcharts';

import { ReportsRoutingModule } from './reports-routing-module';
import { Reports } from './reports/reports';


@NgModule({
  declarations: [
    Reports
  ],
  imports: [
    CommonModule,
    ReportsRoutingModule,
    NzTabsModule,
    NzTableModule,
    NzCardModule,
    NgApexchartsModule
  ]
})
export class ReportsModule { }
