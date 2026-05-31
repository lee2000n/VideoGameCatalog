import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { VideoGame } from '../../models/video-game';
import { VideoGameService } from '../../services/video-game.service';

@Component({
  selector: 'app-game-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './game-list.html'
})
export class GameListComponent implements OnInit {
  games: VideoGame[] = [];
  isLoading = true;
  errorMessage = '';

  constructor(private readonly videoGameService: VideoGameService) {}

  ngOnInit(): void {
    this.videoGameService.getAll().subscribe({
      next: (games) => {
        this.games = games;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load video games. Please make sure the API is running.';
        this.isLoading = false;
      }
    });
  }
  delete(id: number): void {
  if (!confirm('Are you sure you want to delete this video game?')) {
    return;
  }

  this.videoGameService.delete(id).subscribe({
    next: () => {
      this.games = this.games.filter(game => game.id !== id);
    },
    error: () => {
      this.errorMessage = 'Unable to delete video game.';
    }
  });
}
}
