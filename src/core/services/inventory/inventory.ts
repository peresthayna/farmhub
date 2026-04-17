import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Inventory } from '../../../model/Inventory';
import { InventoryRequestCreate } from '../../../model/InventoryRequestCreate';
import { InventoryRequestUpdate } from '../../../model/InventoryRequestUpdate';

@Injectable({
  providedIn: 'root',
})
export class InventoryService {
  private readonly API_URL = 'http://localhost:8080/api/inventories';

  constructor(private http: HttpClient) { }

  getByFarmId(id: number): Observable<Inventory[]> {
    return this.http.get<Inventory[]>(`${this.API_URL}/farm/${id}`);
  }

  create(inventory: InventoryRequestCreate): Observable<Inventory> {
    return this.http.post<Inventory>(this.API_URL, inventory);
  }

  update(id: number, inventory: InventoryRequestUpdate): Observable<Inventory> {
    return this.http.put<Inventory>(`${this.API_URL}/${id}`, inventory);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.API_URL}/${id}`);
  }
}
