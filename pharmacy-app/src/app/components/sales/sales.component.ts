import { Component, OnInit } from '@angular/core';
import { Sale } from '../../models/sale.model';
import { SaleService } from '../../services/sale.service';

@Component({
  selector: 'app-sales',
  templateUrl: './sales.component.html',
  styleUrls: ['./sales.component.css']
})
export class SalesComponent implements OnInit {
  sales: Sale[] = [];

  pageSize = 5;
  currentPage = 1;

  constructor(private saleService: SaleService) {}

  ngOnInit(): void {
    this.saleService.getAll().subscribe({
      next: (data) => this.sales = data.sort((a, b) => new Date(b.saleDate).getTime() - new Date(a.saleDate).getTime())
    });
  }

  get totalRevenue(): number {
    return this.sales.reduce((sum, s) => sum + s.totalAmount, 0);
  }

  get totalPages(): number {
    return Math.ceil(this.sales.length / this.pageSize);
  }

  get pagedSales(): Sale[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.sales.slice(start, start + this.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) this.currentPage = page;
  }
}
