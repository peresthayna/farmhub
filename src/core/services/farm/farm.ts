import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Farm } from '../../../model/Farm';

@Injectable({
  providedIn: 'root',
})
export class FarmService {
  private readonly API_URL = 'http://localhost:8080/api/farms';

  constructor(private http: HttpClient) { }

  listAll(): Observable<Farm[]> {
    return this.http.get<Farm[]>(this.API_URL);
  }

  getById(id: number): Observable<Farm> {
    return this.http.get<Farm>(`${this.API_URL}/${id}`);
  }

  create(farm: Farm): Observable<Farm> {
    return this.http.post<Farm>(this.API_URL, farm);
  }

  update(id: number, farm: Farm): Observable<Farm> {
    return this.http.put<Farm>(`${this.API_URL}/${id}`, farm);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.API_URL}/${id}`);
  }
}
