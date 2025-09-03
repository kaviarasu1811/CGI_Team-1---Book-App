import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FavoritesComponent } from './favorites/favorites.component';
import { AuthorsComponent } from './authors/authors.component';
import { RecommendationsComponent } from './recommendations/recommendations.component';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, AuthorsComponent, RecommendationsComponent,FavoritesComponent,RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {}
