import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Medicine } from '../models/medicine.model';

@Injectable({ providedIn: 'root' })
export class MedicineService {
  private apiUrl = 'http://localhost:5000/api/medicines';

  constructor(private http: HttpClient) {}

  getAll(search?: string): Observable<Medicine[]> {
    let params = new HttpParams();
    if (search) params = params.set('search', search);
    return this.http.get<Medicine[]>(this.apiUrl, { params });
  }

  add(medicine: Omit<Medicine, 'id'>): Observable<Medicine> {
    return this.http.post<Medicine>(this.apiUrl, medicine);
  }
}
