import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WorkoutGenerationPageComponent } from './workout-generation-page.component';

describe('WorkoutGenerationPageComponent', () => {
  let component: WorkoutGenerationPageComponent;
  let fixture: ComponentFixture<WorkoutGenerationPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WorkoutGenerationPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WorkoutGenerationPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
