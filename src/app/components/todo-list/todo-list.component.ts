import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { TodoService } from '../../services/todo.service';
import { Todo } from '../../models/todo.model';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css']
})
export class TodoListComponent implements OnInit {
  todos$: Observable<Todo[]>;
  newTodoTitle = '';
  editingTodoId: number | null = null;
  editingTitle = '';
  filter: 'all' | 'active' | 'completed' = 'all';

  constructor(private todoService: TodoService) {
    this.todos$ = this.todoService.getTodos();
  }

  ngOnInit(): void {}

  addTodo(): void {
    if (this.newTodoTitle.trim()) {
      this.todoService.addTodo(this.newTodoTitle);
      this.newTodoTitle = '';
    }
  }

  toggleTodo(id: number): void {
    this.todoService.toggleTodo(id);
  }

  deleteTodo(id: number): void {
    if (confirm('Are you sure you want to delete this todo?')) {
      this.todoService.deleteTodo(id);
    }
  }

  startEditing(todo: Todo): void {
    this.editingTodoId = todo.id;
    this.editingTitle = todo.title;
  }

  cancelEditing(): void {
    this.editingTodoId = null;
    this.editingTitle = '';
  }

  saveEdit(id: number): void {
    if (this.editingTitle.trim()) {
      this.todoService.updateTodoTitle(id, this.editingTitle);
    }
    this.cancelEditing();
  }

  clearCompleted(): void {
    this.todoService.clearCompleted();
  }

  setFilter(filter: 'all' | 'active' | 'completed'): void {
    this.filter = filter;
  }

  filterTodos(todos: Todo[]): Todo[] {
    if (this.filter === 'active') {
      return todos.filter(t => !t.completed);
    } else if (this.filter === 'completed') {
      return todos.filter(t => t.completed);
    }
    return todos;
  }

  getActiveCount(todos: Todo[]): number {
    return todos.filter(t => !t.completed).length;
  }

  getCompletedCount(todos: Todo[]): number {
    return todos.filter(t => t.completed).length;
  }
}
