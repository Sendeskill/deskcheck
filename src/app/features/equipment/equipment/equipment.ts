import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EquipmentService, EquipmentItem } from '../../../core/services/equipment';

@Component({
  selector: 'app-equipment',
  standalone: false,
  templateUrl: './equipment.html',
  styleUrl: './equipment.scss'
})
export class Equipment {
  isModalOpen = false;
  form: FormGroup;
  get listOfData(): EquipmentItem[] { return this.equipmentSvc.list(); }

  constructor(private fb: FormBuilder, private equipmentSvc: EquipmentService) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      code: ['', Validators.required],
      price: [null, [Validators.required, Validators.min(0)]]
    });
  }

  // Non-null getters for template validation bindings
  get nameCtrl() { return this.form.get('name')!; }
  get descriptionCtrl() { return this.form.get('description')!; }
  get codeCtrl() { return this.form.get('code')!; }
  get priceCtrl() { return this.form.get('price')!; }

  openModal(): void {
    this.isModalOpen = true;
  }

  handleCancel(): void {
    this.isModalOpen = false;
    this.form.reset();
  }

  handleOk(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const value = this.form.value as EquipmentItem;
    this.equipmentSvc.add(value);
    this.handleCancel();
  }

  formatCurrency = (value: number | string): string => {
    if (value == null) return '';
    const n = typeof value === 'string' ? Number(value.replace(/\D/g, '')) / 100 : value;
    return `R$ ${n}`;
  };

  parseCurrency = (value: string): number => {
    if (!value) return 0;
    return Number(value.replace(/[^0-9.-]+/g, ''));
  };
}
