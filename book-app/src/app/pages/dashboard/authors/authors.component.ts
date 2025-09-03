import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-authors',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './authors.component.html',
  styleUrls: ['./authors.component.css']
})
export class AuthorsComponent {
  loading = true; // ✅ Added
  authors: { name: string }[] = []; // ✅ Added

  constructor() {
    // Simulate loading
    setTimeout(() => {
      this.authors = [
        { name: 'J.K. Rowling' },
        { name: 'George R.R. Martin' },
        { name: 'J.R.R. Tolkien' }
      ];
      this.loading = false;
    }, 1500);
  }
}
