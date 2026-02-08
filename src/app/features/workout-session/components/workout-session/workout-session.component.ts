import { Component } from '@angular/core';
import { WorkoutPlanService } from '../../services/workout-plan.service';
import { WorkoutPlan } from '../../models/workout-plan.model';
import { PrimengModule } from '../../../../@shared/primeng/primeng.module';

@Component({
  selector: 'app-workout-session',
  imports: [PrimengModule],
  templateUrl: './workout-session.component.html',
  styleUrl: './workout-session.component.scss',
})
export class WorkoutSessionComponent {
  workoutPlan: WorkoutPlan | null = null;
  workoutRows: any[] = [];

  constructor(private workoutPlanService: WorkoutPlanService) {}

  ngOnInit() {
    this.workoutPlanService.getWorkoutPlan().subscribe((resp) => {
      this.workoutPlan = resp.workoutPlan;
      if (this.workoutPlan) {
        this.workoutRows = this.flattenWorkout(this.workoutPlan);
      } else {
        this.workoutRows = [];
      }
    });
  }

  private flattenWorkout(plan: any): any[] {
    return [
      ...plan.warmUp.map((e: any) => ({ ...e, section: 'Warm Up' })),
      ...plan.mainWorkout.map((e: any) => ({ ...e, section: 'Main Workout' })),
      ...plan.coolDown.map((e: any) => ({ ...e, section: 'Cool Down' })),
    ];
  }
}
