import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EquipmentService, EquipmentItem } from '../../../core/services/equipment';

@Component({
  selector: 'app-checklists',
  standalone: false,
  templateUrl: './checklists.html',
  styleUrl: './checklists.scss'
})
export class Checklists {
  isModalOpen = false;
  form: FormGroup;
  list: Array<{ equipmentCode: string; valid: boolean; date: string } > = [
    { equipmentCode: 'TF-500', valid: true, date: new Date().toISOString() }
  ];

  get equipmentOptions(): EquipmentItem[] { return this.eqSvc.list(); }

  constructor(private fb: FormBuilder, private eqSvc: EquipmentService) {
    this.form = this.fb.group({
      equipmentCode: ['', Validators.required],
      valid: [true, Validators.required],
      date: [null, Validators.required]
    });
  }

  openModal(): void { this.isModalOpen = true; }
  handleCancel(): void { this.isModalOpen = false; this.form.reset({ valid: true }); }
  handleOk(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const value = this.form.value as { equipmentCode: string; valid: boolean; date: Date };
    this.list = [...this.list, { equipmentCode: value.equipmentCode, valid: value.valid, date: value.date.toISOString() }];
    this.handleCancel();
  }
}
