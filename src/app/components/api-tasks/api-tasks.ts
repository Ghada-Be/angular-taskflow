import {
  Component,
  inject,
  signal,
  OnInit
} from '@angular/core';

import {
  TaskApiService,
  ApiTask
} from '../../services/task-api';

@Component({
  selector: 'app-api-tasks',
  standalone: true,
  imports: [],
  templateUrl: './api-tasks.html',
  styleUrl: './api-tasks.scss'
})
export class ApiTasks implements OnInit {

  private taskService = inject(TaskApiService);

  tasks = signal<ApiTask[]>([]);

  loading = signal(false);

  error = signal('');

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {

    this.loading.set(true);
    this.error.set('');

    this.taskService.getTasks().subscribe({

      next: (data) => {

        this.tasks.set(data);

        this.loading.set(false);

        console.log('Données reçues :', data);

      },

      error: () => {

        this.error.set(
          'Impossible de récupérer les tâches.'
        );

        this.loading.set(false);

      }

    });

  }

}