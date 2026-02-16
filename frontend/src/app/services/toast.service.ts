import { Injectable } from '@angular/core';

export interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error' | 'warning';
}

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  toasts: Toast[] = [];
  private counter = 0;

  show(message: string, type: 'success' | 'error' | 'warning' = 'success'): void {
    const id = this.counter++;
    this.toasts.push({ id, message, type });
    setTimeout(() => this.remove(id), 4000);
  }

  remove(id: number): void {
    this.toasts = this.toasts.filter(t => t.id !== id);
  }
}
