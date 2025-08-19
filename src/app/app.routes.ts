import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Protected } from './protected/protected';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'protected', component: Protected, canActivate: [AuthGuard] }
];




