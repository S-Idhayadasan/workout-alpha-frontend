import { Component } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import { PrimengModule } from '../../../../@shared/primeng/primeng.module';

@Component({
  selector: 'app-workout-generation-page',
  imports: [PrimengModule],
  templateUrl: './workout-generation-page.component.html',
  styleUrl: './workout-generation-page.component.scss',
})
export class WorkoutGenerationPageComponent {
  userDetailForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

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

  submitForm() {}
}
