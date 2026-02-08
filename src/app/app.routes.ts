import { Routes } from '@angular/router';
import { LayoutComponent } from './core/layout/layout.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'auth', pathMatch: 'full' },
  //Public routes
  {
    path: 'auth',
    loadChildren: () =>
      import('../app/features/auth/auth.module').then((m) => m.AuthModule),
  },

  //Private Routes (require login)
  {
    path: 'features',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: 'generate',
        loadChildren: () =>
          import('./features/workout-generation/workout-generation.module').then(
            (m) => m.WorkoutGenerationModule,
          ),
      },
      {
        path: 'workout-session',
        loadChildren: () =>
          import('./features/workout-session/workout-session.module').then(
            (m) => m.WorkoutSessionModule,
          ),
      },
      { path: '', redirectTo: 'generate', pathMatch: 'full' },
    ],
  },
];
