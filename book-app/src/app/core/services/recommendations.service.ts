import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RecommendationsService {
  private apiUrl = 'https://localhost:7200/api/Recommendation';

  constructor(private http: HttpClient) {}

  // Search books by query
  searchBooks(query: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${query}`);
  }
}
