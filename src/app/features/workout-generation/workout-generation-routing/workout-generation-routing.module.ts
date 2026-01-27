import { NgModule } from '@angular/core';
import { RouterModule, RouterOutlet, Routes } from '@angular/router';
import { WorkoutGenerationPageComponent } from '../pages/workout-generation-page/workout-generation-page.component';

const routes: Routes = [
  {
    path: '',
    component: WorkoutGenerationPageComponent,
  },
];

@NgModule({
  declarations: [],
  imports: [RouterModule.forChild(routes)],
  exports: [RouterOutlet],
})
export class WorkoutGenerationRoutingModule {}
