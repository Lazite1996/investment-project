import { Component, OnInit } from '@angular/core';
import { TaskService, Task } from '../services/task.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  tasks: Task[] = [];

  title = '';
  description = '';
  status: 'PENDING' | 'COMPLETED' = 'PENDING';

  editingTaskId: number | null = null;

  constructor(private taskService: TaskService, private auth: AuthService) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.taskService.getTasks().subscribe(tasks => {
      this.tasks = tasks;
    });
  }

  createTask() {
    const newTask = {
      title: this.title,
      description: this.description,
      status: this.status
    };

    this.taskService.addTask(newTask).subscribe(() => {
      this.resetForm();
      this.loadTasks();
    });
  }

  editTask(task: Task) {
    this.editingTaskId = task.id;
    this.title = task.title;
    this.description = task.description ?? '';
    this.status = task.status;
  }

  updateTask() {
    if (this.editingTaskId === null) return;

    const updated = {
      title: this.title,
      description: this.description,
      status: this.status
    };

    this.taskService.updateTask(this.editingTaskId, updated).subscribe(() => {
      this.resetForm();
      this.loadTasks();
      this.editingTaskId = null;
    });
  }

  deleteTask(id: number) {
    this.taskService.deleteTask(id).subscribe(() => {
      this.loadTasks();
    });
  }

  resetForm() {
    this.title = '';
    this.description = '';
    this.status = 'PENDING';
  }

  logout() {
    this.auth.logout();
  }
}
