import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Todo } from '../models/todo.model';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private todos: Todo[] = [];
  private todosSubject = new BehaviorSubject<Todo[]>([]);
  private nextId = 1;

  todos$: Observable<Todo[]> = this.todosSubject.asObservable();

  constructor() {
    this.loadFromLocalStorage();
  }

  getTodos(): Observable<Todo[]> {
    return this.todos$;
  }

  addTodo(title: string): void {
    if (title.trim()) {
      const newTodo: Todo = {
        id: this.nextId++,
        title: title.trim(),
        completed: false,
        createdAt: new Date()
      };
      this.todos.push(newTodo);
      this.updateTodos();
    }
  }

  toggleTodo(id: number): void {
    const todo = this.todos.find(t => t.id === id);
    if (todo) {
      todo.completed = !todo.completed;
      this.updateTodos();
    }
  }

  deleteTodo(id: number): void {
    this.todos = this.todos.filter(t => t.id !== id);
    this.updateTodos();
  }

  updateTodoTitle(id: number, title: string): void {
    const todo = this.todos.find(t => t.id === id);
    if (todo && title.trim()) {
      todo.title = title.trim();
      this.updateTodos();
    }
  }

  clearCompleted(): void {
    this.todos = this.todos.filter(t => !t.completed);
    this.updateTodos();
  }

  private updateTodos(): void {
    this.todosSubject.next([...this.todos]);
    this.saveToLocalStorage();
  }

  private saveToLocalStorage(): void {
    localStorage.setItem('todos', JSON.stringify(this.todos));
    localStorage.setItem('nextId', this.nextId.toString());
  }

  private loadFromLocalStorage(): void {
    const savedTodos = localStorage.getItem('todos');
    const savedNextId = localStorage.getItem('nextId');
    
    if (savedTodos) {
      this.todos = JSON.parse(savedTodos).map((todo: any) => ({
        ...todo,
        createdAt: new Date(todo.createdAt)
      }));
      this.todosSubject.next([...this.todos]);
    }
    
    if (savedNextId) {
      this.nextId = parseInt(savedNextId, 10);
    }
  }
}
