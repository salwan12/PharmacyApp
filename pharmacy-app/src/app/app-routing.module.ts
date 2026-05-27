import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MedicineListComponent } from './components/medicine-list/medicine-list.component';
import { AddMedicineComponent } from './components/add-medicine/add-medicine.component';
import { SalesComponent } from './components/sales/sales.component';

const routes: Routes = [
  { path: '', redirectTo: 'medicines', pathMatch: 'full' },
  { path: 'medicines', component: MedicineListComponent },
  { path: 'add-medicine', component: AddMedicineComponent },
  { path: 'sales', component: SalesComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
