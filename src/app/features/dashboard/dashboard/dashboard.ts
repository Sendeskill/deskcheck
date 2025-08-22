import { Component, ViewChild } from '@angular/core';
import { ApexAxisChartSeries, ApexChart, ApexXAxis, ApexDataLabels, ApexStroke, ApexGrid, ApexTitleSubtitle } from 'ng-apexcharts';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {
  salesSeries: ApexAxisChartSeries = [
    { name: 'Produção', data: [44, 55, 41, 67, 22, 43, 21, 49, 72, 66, 48, 80] },
    { name: 'Vendas', data: [30, 40, 45, 50, 49, 60, 70, 91, 125, 110, 95, 120] }
  ];
  salesChart: ApexChart = { type: 'line', height: 260, toolbar: { show: false } };
  salesXAxis: ApexXAxis = { categories: ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'] };
  salesDataLabels: ApexDataLabels = { enabled: false };
  salesStroke: ApexStroke = { curve: 'smooth' };
  salesTitle: ApexTitleSubtitle = { text: 'Produção x Vendas', align: 'left' };

  statusSeries: ApexAxisChartSeries = [
    { name: 'OK', data: [70, 68, 72, 74, 76, 78, 80] },
    { name: 'Alerta', data: [20, 22, 18, 16, 15, 14, 12] },
    { name: 'Falha', data: [10, 10, 10, 10, 9, 8, 8] }
  ];
  statusChart: ApexChart = { type: 'area', height: 260, toolbar: { show: false } };
  statusXAxis: ApexXAxis = { categories: ['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'] };
  statusTitle: ApexTitleSubtitle = { text: 'Status de Equipamentos (semana)', align: 'left' };
}
