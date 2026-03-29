import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Registry } from './model/registry.model';

@Injectable({
  providedIn: 'root',
})
export class RegistryService {
  private readonly baseUrl = '/v1/registry';

  constructor(private http: HttpClient) {}

  fetchPets() : Observable<Registry[]> {
    return this.http.get<Registry[]>(`${this.baseUrl}/pets`);
  }
}
