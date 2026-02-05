import { TestBed } from '@angular/core/testing';

import { WorkoutGenerationService } from './workout-generation.service';

describe('WorkoutGenerationService', () => {
  let service: WorkoutGenerationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WorkoutGenerationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
