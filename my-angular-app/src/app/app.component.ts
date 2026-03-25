import { Component } from '@angular/core';

interface Task {
  text: string;
  completed: boolean;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  tasks: Task[] = [
    { text: 'Aprender Angular (v16)', completed: true },
    { text: 'Configurar el sistema frontend moderno', completed: true },
    { text: 'Agregar nuevas funcionalidades con TypeScript', completed: false }
  ];

  newTaskText = '';
  filterStatus: boolean | string = ''; // '' (All), true (Completed), false (Pending)

  // Add a new task
  addTask() {
    if (this.newTaskText.trim() === '') return;

    this.tasks.push({
      text: this.newTaskText,
      completed: false
    });

    this.newTaskText = ''; // Clear input
  }

  // Set filter status
  setFilter(status: boolean | string) {
    this.filterStatus = status;
  }

  // Delete a task
  deleteTask(index: number) {
    this.tasks.splice(index, 1);
  }

  // Clear all completed tasks
  clearCompleted() {
    this.tasks = this.tasks.filter(task => !task.completed);
  }

  // Helper for filtered tasks
  get filteredTasks() {
    if (this.filterStatus === '') {
      return this.tasks;
    }
    return this.tasks.filter(task => task.completed === this.filterStatus);
  }

  // Count pending tasks
  get pendingCount() {
    return this.tasks.filter(task => !task.completed).length;
  }
}
