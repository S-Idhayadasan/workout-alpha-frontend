import { Component, Input } from '@angular/core';
import { PrimengModule } from '../../../../@shared/primeng/primeng.module';
import { WorkoutGenerationService } from '../../services/workout-generation.service';
import { log } from 'console';

@Component({
  selector: 'app-request-detail',
  imports: [PrimengModule],
  templateUrl: './request-detail.component.html',
  styleUrl: './request-detail.component.scss',
})
export class RequestDetailComponent {
  @Input() userRequest: any;
  workoutPlan: any;

  constructor(private workGenServices: WorkoutGenerationService) {}

  workoutRows: any[] = [];

  ngOnInit() {
    this.workGenServices.currentWorkoutList$.subscribe((resp) => {
      if (resp && resp.workoutPlan) {
        this.workoutPlan = resp.workoutPlan;
        console.log(this.workoutPlan);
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
