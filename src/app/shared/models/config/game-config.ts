import {InjectionToken} from '@angular/core';

export interface GameConfig {
  apiBaseUrl:'https://cheapshark.com';
  defaultCategory:string;
}
export const GAME_CONFIG= new InjectionToken<GameConfig>('game.config');
