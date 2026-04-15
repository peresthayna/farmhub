import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Crop } from '../../../model/Crop';
import { CropRequestCreate } from '../../../model/CropRequestCreate';
import { CropRequestUpdate } from '../../../model/CropRequestUpdate';

@Injectable({
  providedIn: 'root',
})
export class CropService {
  private readonly API_URL = 'http://localhost:8080/api/crops';

  constructor(private http: HttpClient) { }

  getByFieldId(id: number): Observable<Crop[]> {
    return this.http.get<Crop[]>(`${this.API_URL}/field/${id}`);
  }

  create(crop: CropRequestCreate): Observable<Crop> {
    return this.http.post<Crop>(this.API_URL, crop);
  }

  update(id: number, crop: CropRequestUpdate): Observable<Crop> {
    return this.http.put<Crop>(`${this.API_URL}/${id}`, crop);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.API_URL}/${id}`);
  }
}
