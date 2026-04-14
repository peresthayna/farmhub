import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Field } from '../../../model/Field';
import { FieldRequestCreate } from '../../../model/FieldRequestCreate';
import { FieldRequestUpdate } from '../../../model/FieldRequestUpdate';

@Injectable({
  providedIn: 'root',
})
export class FieldService {
  private readonly API_URL = 'http://localhost:8080/api/fields';

  constructor(private http: HttpClient) { }

  getByFarmId(id: number): Observable<Field[]> {
    return this.http.get<Field[]>(`${this.API_URL}/farm/${id}`);
  }

  create(field: FieldRequestCreate): Observable<Field> {
    return this.http.post<Field>(this.API_URL, field);
  }

  update(id: number, field: FieldRequestUpdate): Observable<Field> {
    return this.http.put<Field>(`${this.API_URL}/${id}`, field);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.API_URL}/${id}`);
  }
}
