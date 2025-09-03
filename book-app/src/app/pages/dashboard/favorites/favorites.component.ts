import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FavoritesService } from '../../../core/services/favorites.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './favorites.component.html',
  styleUrls: ['./favorites.component.css']
})
export class FavoritesComponent implements OnInit {
  favorites: any[] = [];
  loading = false;
  errorMessage: string | null = null;

  constructor(
    private favService: FavoritesService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (this.isLoggedIn()) {
      this.loadUserFavorites();
    }
  }

  loadUserFavorites(): void {
    this.loading = true;
    this.favService.getUserFavorites().subscribe({
      next: (res) => {
        this.favorites = res;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Failed to load favorites';
        this.loading = false;
        console.error('❌ Favorites Load Error:', err);
      }
    });
  }

  addFavorite(bookId: number, bookTitle: string): void {
    if (!this.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }

    const favorite = { bookId, bookTitle };
    this.favService.addFavorite(favorite).subscribe({
      next: () => this.loadUserFavorites(),
      error: (err) => console.error('❌ Add Favorite Error:', err)
    });
  }

  removeFavorite(id: number): void {
    if (!this.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }

    this.favService.removeFavorite(id).subscribe({
      next: () => this.loadUserFavorites(),
      error: (err) => console.error('❌ Remove Favorite Error:', err)
    });
  }

  isLoggedIn(): boolean {
    return !!this.authService.getToken();
  }

  goToLogin(): void {
    this.router.navigate(['/login']);
  }
}
