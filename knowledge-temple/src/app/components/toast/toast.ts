import { Component, signal } from '@angular/core';

export interface ToastMessage {
  id: number;
  text: string;
  type: 'success' | 'error' | 'info';
}

@Component({
  selector: 'app-toast-container',
  standalone: true,
  template: `
    <div class="toast-wrapper" aria-live="polite">
      @for (toast of toasts(); track toast.id) {
        <div class="toast" [class]="toast.type">
          <span>{{ toast.text }}</span>
          <button (click)="remove(toast.id)" aria-label="Close">×</button>
        </div>
      }
    </div>
  `,
  styles: [`
    .toast-wrapper {
      position: fixed;
      bottom: 1.5rem;
      right: 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      z-index: 9999;
    }
    .toast {
      padding: 0.75rem 1.25rem;
      border-radius: 6px;
      color: #fff;
      display: flex;
      align-items: center;
      gap: 1rem;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      animation: slideIn 0.2s ease-out;
    }
    .info { background: #2b6cb0; }
    .success { background: #2f855a; }
    .error { background: #c53030; }
    button { background: none; border: none; color: inherit; cursor: pointer; font-size: 1.2rem; }
    @keyframes slideIn {
      from { transform: translateY(100%); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
  `]
})
export class ToastContainerComponent {
  toasts = signal<ToastMessage[]>([]);
  private counter = 0;

  add(text: string, type: 'success' | 'error' | 'info' = 'info', duration = 3000) {
    const id = ++this.counter;
    this.toasts.update(list => [...list, { id, text, type }]);
    setTimeout(() => this.remove(id), duration);
  }

  remove(id: number) {
    this.toasts.update(list => list.filter(t => t.id !== id));
  }
}