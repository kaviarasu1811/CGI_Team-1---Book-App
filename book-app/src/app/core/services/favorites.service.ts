// src/app/core/services/favorites.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {
  private apiUrl = 'https://localhost:7200/api/Favorites';

  constructor(private http: HttpClient, private authService: AuthService) {}

  // Public - fetch all favorites (visible to everyone)
  getAllFavorites(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // Private - fetch only logged-in user’s favorites
  getUserFavorites(): Observable<any[]> {
    const headers = this.getAuthHeaders();
    return this.http.get<any[]>(this.apiUrl, { headers });
  }

  // Private - add favorite
  addFavorite(favorite: any): Observable<any> {
    const headers = this.getAuthHeaders();
    return this.http.post(this.apiUrl, favorite, { headers });
  }

  // Private - remove favorite
  removeFavorite(id: number): Observable<any> {
    const headers = this.getAuthHeaders();
    return this.http.delete(`${this.apiUrl}/${id}`, { headers });
  }

  // Helper to attach token
  private getAuthHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }
}
