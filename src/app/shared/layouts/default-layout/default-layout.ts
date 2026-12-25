import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../header/header';
import { SidebarComponent } from '../sidebar/sidebar';
import { ConfirmOutletComponent } from '../../components/confirm-outlet/confirm-outlet';
import { ToastContainerComponent } from '../../components/toast-container/toast-container';

@Component({
  selector: 'app-default-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    HeaderComponent,
    SidebarComponent,
    ConfirmOutletComponent,
    ToastContainerComponent,
  ],
  template: `
    <div class="min-h-screen flex flex-col overflow-x-hidden">
      <app-header></app-header>
      <div class="flex flex-1 min-w-0 relative">
        <app-sidebar></app-sidebar>
        <main class="flex-1 min-w-0 p-3 sm:p-4 lg:p-6 overflow-y-auto bg-slate-50 dark:bg-dark-bg">
          <router-outlet></router-outlet>
        </main>
      </div>
    </div>
    <app-confirm-outlet></app-confirm-outlet>

    <!-- Fixed viewport toast overlay — renders above all modals (z-50) and the sidebar -->
    <app-toast-container></app-toast-container>
  `,
  styles: [],
})
export class DefaultLayoutComponent {}
