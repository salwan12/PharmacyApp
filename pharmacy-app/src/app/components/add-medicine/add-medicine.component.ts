import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MedicineService } from '../../services/medicine.service';

@Component({
  selector: 'app-add-medicine',
  templateUrl: './add-medicine.component.html',
  styleUrls: ['./add-medicine.component.css']
})
export class AddMedicineComponent {
  form: FormGroup;
  message = '';
  messageType: 'success' | 'error' = 'success';

  constructor(private fb: FormBuilder, private medicineService: MedicineService, private router: Router) {
    this.form = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(2)]],
      brand: ['', Validators.required],
      notes: [''],
      expiryDate: ['', Validators.required],
      quantity: [1, [Validators.required, Validators.min(0)]],
      price: [0.00, [Validators.required, Validators.min(0)]]
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const medicine = { ...this.form.value, id: 0 };
    this.medicineService.add(medicine).subscribe({
      next: () => {
        this.showMessage('Medicine added successfully!', 'success');
        this.form.reset({ quantity: 1, price: 0.00 });
        setTimeout(() => this.router.navigate(['/medicines']), 1500);
      },
      error: () => this.showMessage('Failed to add medicine.', 'error')
    });
  }

  showMessage(msg: string, type: 'success' | 'error'): void {
    this.message = msg;
    this.messageType = type;
    setTimeout(() => this.message = '', 5000);
  }

  isInvalid(field: string): boolean {
    const ctrl = this.form.get(field);
    return !!(ctrl && ctrl.invalid && ctrl.touched);
  }
}
