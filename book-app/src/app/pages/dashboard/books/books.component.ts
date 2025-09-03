import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FavoritesService } from '../../../core/services/favorites.service';

@Component({
  selector: 'app-books',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './books.component.html',
  styleUrls: ['./books.component.css']
})
export class BooksComponent implements OnInit {
  books: any[] = [];

  constructor(private favoritesService: FavoritesService) {}

  ngOnInit(): void {
    // For now, mock data (later we integrate with backend / openlibrary)
    this.books = [
      { id: 1, title: 'Clean Code', author: 'Robert C. Martin' },
      { id: 2, title: 'The Pragmatic Programmer', author: 'Andrew Hunt' },
      { id: 3, title: 'Design Patterns', author: 'Erich Gamma' }
    ];
  }

  addToFavorites(book: any): void {
    this.favoritesService.addFavorite(book).subscribe({
      next: () => alert(`${book.title} added to favorites!`),
      error: (err) => console.error('❌ Error adding favorite:', err)
    });
  }
}
