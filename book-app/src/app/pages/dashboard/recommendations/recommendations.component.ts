import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RecommendationsService } from '../../../core/services/recommendations.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-recommendations',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './recommendations.component.html',
  styleUrls: ['./recommendations.component.css']
})
export class RecommendationsComponent {
  query: string = '';
  books: any[] = [];
  loading = false;
  errorMessage: string | null = null;

  constructor(
    private recService: RecommendationsService,
    private authService: AuthService,
    private router: Router
  ) {}

  onSearch(): void {
    if (!this.query.trim()) return;

    // ✅ If user not logged in, redirect to login
    if (!this.authService.getToken()) {
      this.router.navigate(['/login']);
      return;
    }

    this.loading = true;
    this.errorMessage = null;
    this.books = [];

    this.recService.searchBooks(this.query).subscribe({
      next: (res) => {
        this.loading = false;
        // OpenLibrary returns "docs" array
        this.books = res?.docs || [];
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = 'Failed to fetch recommendations.';
        console.error('❌ Recommendation Error:', err);
      }
    });
  }
}
