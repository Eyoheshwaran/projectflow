import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-dashboard',
  imports: [
    CommonModule,
    MatCardModule,
    MatProgressBarModule,
    MatListModule
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {

  stats = [
    { title: 'Projects', value: 12 },
    { title: 'Tasks', value: 86 },
    { title: 'Members', value: 15 },
    { title: 'Completed', value: 70 }
  ];

  recentProjects = [
    { name: 'CRM System', status: 'Active', progress: 65 },
    { name: 'HR Portal', status: 'Completed', progress: 100 },
    { name: 'Inventory', status: 'Pending', progress: 25 }
  ];

  recentTasks = [
    'Fix Login Bug',
    'Create Dashboard',
    'Deploy Backend'
  ];
}
