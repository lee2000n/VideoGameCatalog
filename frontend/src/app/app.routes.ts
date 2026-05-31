import { Routes } from '@angular/router';
import { GameListComponent } from './pages/game-list/game-list';
import { GameEditComponent } from './pages/game-edit/game-edit';
import { GameCreateComponent } from './pages/game-create/game-create';

export const routes: Routes = [
  { path: '', component: GameListComponent },
  { path: 'games/create', component: GameCreateComponent },
  { path: 'games/:id/edit', component: GameEditComponent },
  { path: '**', redirectTo: '' }
];