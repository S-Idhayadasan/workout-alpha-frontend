import { Routes } from '@angular/router';
import { LayoutComponent } from './core/layout/layout.component';

export const routes: Routes = [
  {
    path: '',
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
