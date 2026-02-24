import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { Todo } from '../../models/todo.model';
import { TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css']
})
export class TodoListComponent implements OnInit {
  todos$: Observable<Todo[]>;
  newTodoTitle = '';
  filter: 'all' | 'active' | 'completed' = 'all';
  editingTodoId: number | null = null;
  editingTitle = '';

  constructor(private todoService: TodoService) {
    this.todos$ = this.todoService.todos$;
  }

  ngOnInit(): void {
    this.todoService.loadTodos();
  }

  addTodo(): void {
    if (this.newTodoTitle.trim()) {
      this.todoService.addTodo(this.newTodoTitle.trim());
      this.newTodoTitle = '';
    }
  }

  toggleTodo(id: number): void {
    this.todoService.toggleTodo(id);
  }

  deleteTodo(id: number): void {
    this.todoService.deleteTodo(id);
  }

  setFilter(filter: 'all' | 'active' | 'completed'): void {
    this.filter = filter;
    this.todoService.setFilter(filter);
  }

  startEditing(todo: Todo): void {
    this.editingTodoId = todo.id;
    this.editingTitle = todo.title;
  }

  saveEdit(id: number): void {
    if (this.editingTitle.trim()) {
      this.todoService.updateTodo(id, this.editingTitle.trim());
    }
    this.cancelEditing();
  }

  cancelEditing(): void {
    this.editingTodoId = null;
    this.editingTitle = '';
  }

  filterTodos(todos: Todo[]): Todo[] {
    switch (this.filter) {
      case 'active':
        return todos.filter(todo => !todo.completed);
      case 'completed':
        return todos.filter(todo => todo.completed);
      default:
        return todos;
    }
  }

  getActiveCount(todos: Todo[]): number {
    return todos.filter(todo => !todo.completed).length;
  }

  getCompletedCount(todos: Todo[]): number {
    return todos.filter(todo => todo.completed).length;
  }

  clearCompleted(): void {
    this.todoService.clearCompleted();
  }

  get activeCount$(): Observable<number> {
    return this.todoService.activeCount$;
  }

  get completedCount$(): Observable<number> {
    return this.todoService.completedCount$;
  }
}
