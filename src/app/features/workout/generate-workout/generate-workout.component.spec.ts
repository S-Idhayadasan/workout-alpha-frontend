import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenerateWorkoutComponent } from './generate-workout.component';

describe('GenerateWorkoutComponent', () => {
  let component: GenerateWorkoutComponent;
  let fixture: ComponentFixture<GenerateWorkoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GenerateWorkoutComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GenerateWorkoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
