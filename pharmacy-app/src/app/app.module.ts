import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MedicineListComponent } from './components/medicine-list/medicine-list.component';
import { AddMedicineComponent } from './components/add-medicine/add-medicine.component';
import { SalesComponent } from './components/sales/sales.component';

@NgModule({
  declarations: [AppComponent, MedicineListComponent, AddMedicineComponent, SalesComponent],
  imports: [BrowserModule, AppRoutingModule, HttpClientModule, ReactiveFormsModule, FormsModule],
  bootstrap: [AppComponent]
})
export class AppModule {}
