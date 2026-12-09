import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import {provideRouter, withComponentInputBinding} from '@angular/router';
import { routes } from './app.routes';
import {GAME_CONFIG} from './shared/models/config/game-config';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withComponentInputBinding()),
    provideBrowserGlobalErrorListeners(),provideHttpClient(),
    {provide: GAME_CONFIG,
      useValue: {apiBaseUrl: 'https://www.cheapshark.com/api/1.0',
      defaultCategory:'all',},
    }]
}
