import { Component, OnInit } from '@angular/core';
import { CardModule } from 'primeng/card';
import {
  FormGroup,
  FormControl,
  ReactiveFormsModule,
  FormBuilder,
} from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { ApiService } from '../../../core/services/api.service';

@Component({
  selector: 'app-generate-workout',
  standalone: true,
  imports: [CardModule, ReactiveFormsModule, InputTextModule, ButtonModule],
  templateUrl: './generate-workout.component.html',
  styleUrl: './generate-workout.component.scss',
})
export class GenerateWorkoutComponent implements OnInit {
  userDetailForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private _apiService: ApiService,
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

  submitForm() {}
}
