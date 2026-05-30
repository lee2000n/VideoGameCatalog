import { Routes } from '@angular/router';
import { GameListComponent } from './pages/game-list/game-list';
import { GameEditComponent } from './pages/game-edit/game-edit';

export const routes: Routes = [
  { path: '', component: GameListComponent },
  { path: 'games/:id/edit', component: GameEditComponent },
  { path: '**', redirectTo: '' }
];
