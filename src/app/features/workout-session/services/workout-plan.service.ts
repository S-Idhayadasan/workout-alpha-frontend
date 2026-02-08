import { Injectable } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';
import { WorkoutPlan } from '../models/workout-plan.model';

@Injectable({
  providedIn: 'root',
})
export class WorkoutPlanService {
  constructor(private _apiService: ApiService) {}

  getWorkoutPlan() {
    console.log('getWorkoutPlan');
    return this._apiService.get<any>('/currentWorkoutPlan/user');
  }

  getAllWorkoutPlans() {
    return this._apiService.get<WorkoutPlan[]>('/getWorkoutPlan/user');
  }
}
