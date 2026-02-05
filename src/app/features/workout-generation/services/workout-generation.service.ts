import { Injectable } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';
import { WorkoutRequest } from '../models/workout-request';
import { workoutResponse } from '../models/workout-response';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class WorkoutGenerationService {
  constructor(private _apiService: ApiService) {}

  generateWorkout(payload: WorkoutRequest) {
    return this._apiService.post<workoutResponse>('/generate', payload);
  }

  private workoutContext = new BehaviorSubject<workoutResponse | null>(null);
  currentWorkoutList$ = this.workoutContext.asObservable();

  setWorkout(workouts: workoutResponse) {
    this.workoutContext.next(workouts);
  }

  clearWorkout() {
    this.workoutContext.next(null);
  }
}
