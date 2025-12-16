import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task.service';

@Component({
  standalone: true,
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css'],
  imports: [CommonModule, FormsModule]
})
export class TaskListComponent implements OnInit {

  tasks: any[] = [];
  newTask = { title: '', description: '' };

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.taskService.getTasks().subscribe((list: any[]) => {
      this.tasks = list;
    });
  }

  add() {
    this.taskService.addTask(this.newTask).subscribe(() => {
      this.newTask = { title: '', description: '' };
      this.load();
    });
  }

  delete(id: number) {
    this.taskService.deleteTask(id).subscribe(() => this.load());
  }
}
