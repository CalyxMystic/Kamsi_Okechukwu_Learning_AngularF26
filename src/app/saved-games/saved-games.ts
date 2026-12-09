import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GameService } from '../services/game';
import { Saved } from '../services/saved';

@Component({
  imports: [RouterLink],
  selector: 'app-saved-games',
  templateUrl: './saved-games.html',
})
export class SavedGames {
  private gameService = inject(GameService);
  protected saved = inject(Saved);
  savedGames = computed(() =>
    this.gameService.gameList().filter(g => this.saved.isSaved(g.gameID))
  );
}
