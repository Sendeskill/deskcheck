import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  listOfData = [
    { name: 'João', age: 28, address: 'Rua A, 123' },
    { name: 'Maria', age: 34, address: 'Av. B, 456' },
    { name: 'Carlos', age: 22, address: 'Rua C, 789' }
  ];
}
