import { Component } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import { PrimengModule } from '../../../../@shared/primeng/primeng.module';
import { WorkoutGenerationService } from '../../services/workout-generation.service';
import { WorkoutRequest } from '../../models/workout-request';
import { log } from 'console';
import { RequestDetailComponent } from '../../component/request-detail/request-detail.component';

@Component({
  selector: 'app-workout-generation-page',
  imports: [PrimengModule, RequestDetailComponent],
  templateUrl: './workout-generation-page.component.html',
  styleUrl: './workout-generation-page.component.scss',
})
export class WorkoutGenerationPageComponent {
  userDetailForm!: FormGroup;
  workoutReqObj!: WorkoutRequest;
  showDetail = false;

  constructor(
    private fb: FormBuilder,
    private workgenService: WorkoutGenerationService,
  ) {}

  ngOnInit() {
    this.createForm();
  }

  createForm() {
    this.userDetailForm = this.fb.group({
      availableTime: [''],
      equipment: [''],
      fatigueLevel: [''],
      healthCondition: [''],
      additionalNotes: [''],
    });
  }

  mapToObj() {
    this.workoutReqObj = {} as WorkoutRequest;
    this.workoutReqObj.availableTime =
      this.userDetailForm.get('availableTime')?.value;
    this.workoutReqObj.equipment = this.userDetailForm.get('equipment')?.value;
    this.workoutReqObj.fatigueLevel =
      this.userDetailForm.get('fatigueLevel')?.value;
    this.workoutReqObj.healthCondition =
      this.userDetailForm.get('healthCondition')?.value;
    this.workoutReqObj.additionalNotes =
      this.userDetailForm.get('additionalNotes')?.value;
  }

  submitForm() {
    this.mapToObj();
    this.workgenService
      .generateWorkout(this.workoutReqObj)
      .subscribe((resp) => {
        this.workgenService.setWorkout(resp);
        this.showDetail = true;
      });
  }
}
