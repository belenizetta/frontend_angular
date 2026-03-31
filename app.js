// AngularJS 21.2.6 Application Logic

import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-todo-app',
  templateUrl: './todo-app.component.html',
  styleUrls: ['./todo-app.component.css']
})
export class TodoAppComponent implements OnInit {
  tasks: any[] = [
    { text: 'Aprender AngularJS 1.x', completed: true },
    { text: 'Configurar el sistema frontend', completed: true },
    { text: 'Agregar nuevas funcionalidades', completed: false }
  ];

  newTaskText = '';
  filterStatus = ''; // '' (All), true (Completed), false (Pending)

  constructor() { }

  ngOnInit(): void {
  }

  addTask(): void {
    if (this.newTaskText.trim() === '') return;

    this.tasks.push({
      text: this.newTaskText,
      completed: false
    });

    this.newTaskText = ''; // Clear input
  }

  setFilter(status: string): void {
    this.filterStatus = status;
  }

  deleteTask(index: number): void {
    this.tasks.splice(index, 1);
  }

  clearCompleted(): void {
    this.tasks = this.tasks.filter(task => !task.completed);
  }
}