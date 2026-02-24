import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';
import { Todo } from '../models/todo.model';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private todosSubject = new BehaviorSubject<Todo[]>([]);
  private filterSubject = new BehaviorSubject<'all' | 'active' | 'completed'>('all');
  private nextId = 1;

  todos$: Observable<Todo[]> = combineLatest([
    this.todosSubject.asObservable(),
    this.filterSubject.asObservable()
  ]).pipe(
    map(([todos, filter]) => {
      switch (filter) {
        case 'active':
          return todos.filter(todo => !todo.completed);
        case 'completed':
          return todos.filter(todo => todo.completed);
        default:
          return todos;
      }
    })
  );

  activeCount$: Observable<number> = this.todosSubject.pipe(
    map(todos => todos.filter(todo => !todo.completed).length)
  );

  completedCount$: Observable<number> = this.todosSubject.pipe(
    map(todos => todos.filter(todo => todo.completed).length)
  );

  constructor() {
    this.loadFromLocalStorage();
  }

  loadTodos(): void {
    // This method can be used for future API calls
    // Currently, todos are loaded from localStorage in constructor
  }

  addTodo(title: string): void {
    const todos = this.todosSubject.value;
    const newTodo: Todo = {
      id: this.nextId++,
      title,
      completed: false,
      createdAt: new Date()
    };
    const updatedTodos = [...todos, newTodo];
    this.todosSubject.next(updatedTodos);
    this.saveToLocalStorage(updatedTodos);
  }

  toggleTodo(id: number): void {
    const todos = this.todosSubject.value;
    const updatedTodos = todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    this.todosSubject.next(updatedTodos);
    this.saveToLocalStorage(updatedTodos);
  }

  updateTodo(id: number, title: string): void {
    const todos = this.todosSubject.value;
    const updatedTodos = todos.map(todo =>
      todo.id === id ? { ...todo, title } : todo
    );
    this.todosSubject.next(updatedTodos);
    this.saveToLocalStorage(updatedTodos);
  }

  deleteTodo(id: number): void {
    const todos = this.todosSubject.value;
    const updatedTodos = todos.filter(todo => todo.id !== id);
    this.todosSubject.next(updatedTodos);
    this.saveToLocalStorage(updatedTodos);
  }

  clearCompleted(): void {
    const todos = this.todosSubject.value;
    const updatedTodos = todos.filter(todo => !todo.completed);
    this.todosSubject.next(updatedTodos);
    this.saveToLocalStorage(updatedTodos);
  }

  setFilter(filter: 'all' | 'active' | 'completed'): void {
    this.filterSubject.next(filter);
  }

  private saveToLocalStorage(todos: Todo[]): void {
    localStorage.setItem('todos', JSON.stringify(todos));
    localStorage.setItem('nextId', this.nextId.toString());
  }

  private loadFromLocalStorage(): void {
    const todosJson = localStorage.getItem('todos');
    const nextIdStr = localStorage.getItem('nextId');
    
    if (todosJson) {
      const todos = JSON.parse(todosJson);
      this.todosSubject.next(todos);
    }
    
    if (nextIdStr) {
      this.nextId = parseInt(nextIdStr, 10);
    }
  }
}
