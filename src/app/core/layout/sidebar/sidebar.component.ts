import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule, RouterLink],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  LsideItems = [
    {
      name: 'Generate Workout',
      routerLink: 'generate',
      icon: 'pi pi-book',
    },
    {
      name: 'Workout Session',
      routerLink: 'workout-session',
      icon: '/assets/icons/dumbell.png',
    },
  ];
}
