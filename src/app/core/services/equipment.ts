import { Injectable, signal } from '@angular/core';

export interface EquipmentItem {
  name: string;
  description: string;
  code: string;
  price: number;
}

@Injectable({ providedIn: 'root' })
export class EquipmentService {
  list = signal<EquipmentItem[]>([
    { name: 'Tanque de Fermentação', description: 'Tanque de 500L', code: 'TF-500', price: 45000 },
    { name: 'Envasadora', description: 'Linha de envase 3000 garrafas/h', code: 'ENV-3K', price: 120000 }
  ]);

  add(item: EquipmentItem): void {
    this.list.update(arr => [...arr, item]);
  }
}


