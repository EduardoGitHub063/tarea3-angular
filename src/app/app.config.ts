import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { itemsReducer } from './store/items.reducer';
import { API_URL } from './tokens/api-url.token';
import { environment } from '../environments/environment';

import { LOGGER, FANCY } from './tokens/logger.tokens';
import { FancyLogger } from './logging/logger';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }), // necesario con zone.js
    provideRouter(routes),
    provideHttpClient(),
    provideStore({ items: itemsReducer }),
    { provide: API_URL, useValue: environment.apiUrl },
    { provide: FANCY, useClass: FancyLogger },
    { provide: LOGGER, useExisting: FANCY }
  ]
};







