import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GenerateWorkoutComponent } from './features/workout/generate-workout/generate-workout.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, GenerateWorkoutComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'workout-alpha-frontend';
}
