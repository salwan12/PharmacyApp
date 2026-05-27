export interface Sale {
  id: number;
  medicineId: number;
  medicineName: string;
  quantitySold: number;
  unitPrice: number;
  totalAmount: number;
  saleDate: string;
}

export interface CreateSaleRequest {
  medicineId: number;
  quantitySold: number;
}
