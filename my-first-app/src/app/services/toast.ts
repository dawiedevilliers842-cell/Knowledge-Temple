import {
  ApplicationRef,
  ComponentRef,
  EnvironmentInjector,
  Injectable,
  createComponent,
  inject
} from '@angular/core';
import { ToastContainerComponent } from '../components/toast/toast';


@Injectable({ providedIn: 'root' })
export class ToastService {
  private appRef = inject(ApplicationRef);
  private injector = inject(EnvironmentInjector);
  private containerRef?: ComponentRef<ToastContainerComponent>;

  show(message: string, type: 'success' | 'error' | 'info' = 'info', duration = 3000) {
    if (!this.containerRef) {
      this.containerRef = createComponent(ToastContainerComponent, {
        environmentInjector: this.injector,
      });
      document.body.appendChild(this.containerRef.location.nativeElement);
      this.appRef.attachView(this.containerRef.hostView);
    }

    this.containerRef.instance.add(message, type, duration);
  }
}