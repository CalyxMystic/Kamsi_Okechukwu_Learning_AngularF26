import {computed, effect, inject, Injectable} from '@angular/core';
import {Game} from '../shared/models/game';
import {GAME_CONFIG} from '../shared/models/config/game-config';
import {httpResource} from '@angular/common/http';

@Injectable({providedIn: 'root'})
export class GameService {
  private config = inject(GAME_CONFIG);

  private gamesResource = httpResource<Game[]>(
    () => ({
      url: `${this.config.apiBaseUrl}/games`,
      params: { title: 'batman', limit: 20 },
    }),
    { defaultValue: [] },
  );
  private game = this.gamesResource.value;
  gameList = computed(() => (this.gamesResource.error() ? [] : this.game()));
  isLoading = this.gamesResource.isLoading;
  error = this.gamesResource.error;
  ownership=computed(() => [] as Game[])

  gameCount = computed(() =>
    this.gameList().length
  );

  completionRate = computed(() => {
    let total = this.gameList().length;
    if (total === 0) return '0%';
    return `${Math.round((this.ownership().length / total) * 100)}%`;
  });

  filteredGames = computed(() => this.gameList());

  constructor() {
    effect(() => {
      console.log('Game Count is now', this.gameList());
    });
  }

  addGame(g: Game) {
    this.game.update(list => [...list, g]);
  }

  updateGame(updatedGame: Game) {
    this.game.update(list =>
      list.map(item => item.gameID === updatedGame.gameID ? updatedGame : item)
    );
  }

  removeItem(id: string) {
    this.game.update(
      list => list.filter(i => i.gameID !== id)
    );
  }
}
