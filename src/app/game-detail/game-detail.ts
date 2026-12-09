import {Component, computed, inject, input, OnDestroy, OnInit} from '@angular/core';
import {GameService} from '../services/game';
import {Router} from '@angular/router';
import {Confirm} from '../directives/confirm';
import {Saved} from '../services/saved';

@Component({
  imports: [
    Confirm
  ],
  selector: 'app-game-detail',
  styleUrl: './game-detail.css',
  templateUrl: './game-detail.html',
})
export class GameDetail implements OnInit,OnDestroy{
  private openedAt=0;
  ngOnInit(): void {
    this.openedAt=Date.now();
    const selectedGame = this.game();
    console.log(`[lifecycle] opened: ${selectedGame?.external ?? 'Unknown game'}`);
 }
  ngOnDestroy(): void {
    const selectedGame=this.game();
    const timeSpent=Math.round(
      (Date.now()-this.openedAt)/1000
    );
    console.log(`[lifecycle] closed:${'Unkown game'} after ${timeSpent} seconds`)
  }
  goBack():void{
    this.router.navigate(['/games']);
  }
  id=input.required<string>()

  private gameService=inject(GameService)
  private router=inject(Router)

  game = computed(() =>
  this.gameService.gameList().find(g => g.gameID === this.id()))

  deleteGame(gameID: string): void {
    this.gameService.removeItem(gameID);
    this.router.navigate(['/games']);
  }
  protected saved = inject(Saved);
}
