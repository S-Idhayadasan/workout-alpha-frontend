import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterOutlet, Routes } from '@angular/router';
import { WorkoutSessionComponent } from '../components/workout-session/workout-session.component';

const routes: Routes = [
  {
    path: '',
    component: WorkoutSessionComponent,
  },
];

@NgModule({
  declarations: [],
  imports: [CommonModule, RouterModule.forChild(routes)],
  exports: [RouterOutlet],
})
export class WorkoutSessionRoutingModule {}
