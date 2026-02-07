import { Routes } from '@angular/router';
import { LayoutComponent } from './core/layout/layout.component';

export const routes: Routes = [
  { path: '', redirectTo: 'auth', pathMatch: 'full' },
  //Public routes
  {
    path: 'auth',
    loadChildren: () =>
      import('../app/features/auth/auth.module').then((m) => m.AuthModule),
  },

  //Private Routes
  {
    path: 'features',
    component: LayoutComponent,
    children: [
      {
        path: 'generate',
        loadChildren: () =>
          import('./features/workout-generation/workout-generation.module').then(
            (m) => m.WorkoutGenerationModule,
          ),
      },
      { path: '', redirectTo: 'generate', pathMatch: 'full' },
    ],
  },
];
