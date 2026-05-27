import { Component, OnInit } from '@angular/core';
import { Medicine } from '../../models/medicine.model';
import { MedicineService } from '../../services/medicine.service';
import { SaleService } from '../../services/sale.service';

@Component({
  selector: 'app-medicine-list',
  templateUrl: './medicine-list.component.html',
  styleUrls: ['./medicine-list.component.css']
})
export class MedicineListComponent implements OnInit {
  medicines: Medicine[] = [];
  searchQuery = '';
  saleQuantities: { [key: number]: number } = {};
  message = '';
  messageType: 'success' | 'error' = 'success';

  pageSize = 5;
  currentPage = 1;

  get totalPages(): number {
    return Math.ceil(this.medicines.length / this.pageSize);
  }

  get pagedMedicines(): Medicine[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.medicines.slice(start, start + this.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  constructor(
    private medicineService: MedicineService,
    private saleService: SaleService
  ) {}

  ngOnInit(): void {
    this.loadMedicines();
  }

  loadMedicines(): void {
    this.medicineService.getAll(this.searchQuery || undefined).subscribe({
      next: (data) => {
        this.medicines = data;
        data.forEach(m => { this.saleQuantities[m.id] = 1; });
      },
      error: () => this.showMessage('Failed to load medicines.', 'error')
    });
  }

  onSearch(): void {
    this.currentPage = 1;
    this.loadMedicines();
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.currentPage = 1;
    this.loadMedicines();
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) this.currentPage = page;
  }

  getRowClass(medicine: Medicine): string {
    const daysToExpiry = this.getDaysToExpiry(medicine.expiryDate);
    if (daysToExpiry < 30) return 'row-red';
    if (medicine.quantity < 10) return 'row-yellow';
    return '';
  }

  getDaysToExpiry(expiryDate: string): number {
    const expiry = new Date(expiryDate);
    const today = new Date();
    const diff = expiry.getTime() - today.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }

  recordSale(medicine: Medicine): void {
    const qty = this.saleQuantities[medicine.id];
    if (!qty || qty <= 0) {
      this.showMessage('Enter a valid quantity.', 'error');
      return;
    }
    this.saleService.recordSale({ medicineId: medicine.id, quantitySold: qty }).subscribe({
      next: () => {
        this.showMessage(`Sale recorded: ${qty} x ${medicine.fullName}`, 'success');
        this.loadMedicines();
      },
      error: (err) => this.showMessage(err.error || 'Sale failed.', 'error')
    });
  }

  showMessage(msg: string, type: 'success' | 'error'): void {
    this.message = msg;
    this.messageType = type;
    setTimeout(() => this.message = '', 4000);
  }
}
