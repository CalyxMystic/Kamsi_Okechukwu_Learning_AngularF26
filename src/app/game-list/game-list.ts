import { Component, computed, inject, signal } from '@angular/core';
import {MatPaginator, PageEvent} from '@angular/material/paginator';
import {GameListItem} from '../game-list-item/game-list-item';
import {GameEvents} from '../shared/models/game-events';
import {GameService} from '../services/game';
import {Router, RouterLink} from '@angular/router';
import {LowerCasePipe, SlicePipe, TitleCasePipe, UpperCasePipe} from '@angular/common';
import {GenrePipe} from '../pipes/genre-pipe';
import {GameDescriptionPipe} from '../pipes/game-description-pipe';

@Component({
  imports: [GameListItem, RouterLink, TitleCasePipe, UpperCasePipe, LowerCasePipe, SlicePipe, GenrePipe, GameDescriptionPipe, MatPaginator],
  selector: 'app-game-list',
  styleUrl: './game-list.css',
  templateUrl: 'game-list.html',
})
export class GameList {
  private gameService=inject(GameService)
  private router=inject(Router)

  gameList=this.gameService.filteredGames
  completion=this.gameService.completionRate

  onOpenGame(event: GameEvents): void {
    this.router.navigate(['/games',event.id])
  }

  pageIndex = signal(0);
  pageSize = signal(10);

  pagedGames = computed(() => {
    const start = this.pageIndex() * this.pageSize();
    return this.gameList().slice(start, start + this.pageSize());
  });

  onPage(event: PageEvent): void {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }

}
