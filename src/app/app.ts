import {Component, inject} from '@angular/core';
import {RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';
import {Game} from './shared/models/game';
import {EditGuard} from './services/editGuard';
@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './game-card.scss',
  templateUrl: './app.html',
})
export class App {
  protected guardService=inject(EditGuard)
}
