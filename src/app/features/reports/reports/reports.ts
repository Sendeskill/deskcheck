import { Component, AfterViewInit } from '@angular/core';
import { ApexAxisChartSeries, ApexChart, ApexXAxis, ApexTitleSubtitle, ApexNonAxisChartSeries } from 'ng-apexcharts';

@Component({
  selector: 'app-reports',
  standalone: false,
  templateUrl: './reports.html',
  styleUrl: './reports.scss'
})
export class Reports implements AfterViewInit {
  ready = false;
  generalSeries: ApexAxisChartSeries = [
    { name: 'Produção (L)', data: [1200, 1500, 1400, 1700, 1600, 1900] }
  ];
  generalChart: ApexChart = { type: 'bar', height: 260, toolbar: { show: false } };
  generalXAxis: ApexXAxis = { categories: ['Jan','Fev','Mar','Abr','Mai','Jun'] };
  generalTitle: ApexTitleSubtitle = { text: 'Produção Semestral', align: 'left' };

  equipmentData = [
    { name: 'Tanque de Fermentação', uptime: '99.2%', alarms: 2 },
    { name: 'Envasadora', uptime: '97.8%', alarms: 5 },
    { name: 'Pasteurizador', uptime: '98.5%', alarms: 3 }
  ];

  // Equipamentos - série de tendência de uptime
  equipmentTrendSeries: ApexAxisChartSeries = [
    { name: 'Uptime (%)', data: [98.5, 99.1, 98.9, 99.3, 99.0, 99.4] }
  ];
  equipmentTrendChart: ApexChart = { type: 'line', height: 260, toolbar: { show: false } };
  equipmentTrendXAxis: ApexXAxis = { categories: ['Jan','Fev','Mar','Abr','Mai','Jun'] };
  equipmentTrendTitle: ApexTitleSubtitle = { text: 'Uptime últimos 6 meses', align: 'left' };

  // Checklists - donut válidos vs inválidos
  checklistDonutSeries: ApexNonAxisChartSeries = [72, 8]; // válidos, inválidos
  checklistDonutChart: ApexChart = { type: 'donut', height: 260 };
  checklistTitle: ApexTitleSubtitle = { text: 'Checklists (30 dias)', align: 'left' };

  checklistData = [
    { equipment: 'TF-500', valid: true, date: new Date().toISOString() },
    { equipment: 'ENV-3K', valid: false, date: new Date().toISOString() },
    { equipment: 'PST-200', valid: true, date: new Date().toISOString() }
  ];

  ngAfterViewInit(): void {
    setTimeout(() => this.ready = true);
  }
}
