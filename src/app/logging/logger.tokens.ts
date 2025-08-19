import { InjectionToken } from '@angular/core';
import { Logger } from '../logging/logger';

export const FANCY = new InjectionToken<Logger>('FANCY');
export const LOGGER = new InjectionToken<Logger>('LOGGER');

