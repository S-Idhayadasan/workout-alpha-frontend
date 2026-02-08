import { Exercise } from './exercise.model';

export interface WorkoutPlan {
  warmUp: Exercise[];
  mainWorkout: Exercise[];
  coolDown: Exercise[];
}
