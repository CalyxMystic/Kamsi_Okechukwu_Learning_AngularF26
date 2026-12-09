import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import {provideRouter, withComponentInputBinding} from '@angular/router';
import { routes } from './app.routes';
import {GAME_CONFIG} from './shared/models/config/game-config';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withComponentInputBinding()),
    provideBrowserGlobalErrorListeners(),
    {provide: GAME_CONFIG,
      useValue: {apiBaseUrl: 'https://cheapshark.com:',
      defaultCategory:'all',},
    }]
};
