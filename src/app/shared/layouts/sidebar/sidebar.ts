import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Store } from '@ngrx/store';
import { NgIf, NgFor } from '@angular/common';
import { Subject, takeUntil } from 'rxjs';
import { AppState } from '../../../core/store/app.state';
import {
  LucideAngularModule,
  LayoutDashboard,
  Leaf,
  Radio,
  Coins,
  ShoppingCart,
  ArrowLeftRight,
  Sprout,
  Vote,
  ShieldCheck,
  ChevronLeft,
  Activity,
  MapPin,
  BadgeCheck,
  LogIn,
} from 'lucide-angular';
import { toggleSidebar } from '../../../core/store/ui/ui.actions';
import { selectSidebarOpen } from '../../../core/store/ui/ui.selectors';
import { selectIsAuthenticated } from '../../../core/store/auth/auth.selectors';
import { NavItem } from '../../../core/models/shared-interfaces.model';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgIf, NgFor, LucideAngularModule],
  template: `
    <div
      *ngIf="isOpen"
      (click)="toggle()"
      class="lg:hidden fixed inset-0 top-16 z-30 bg-slate-900/40 backdrop-blur-[1px]"
      aria-hidden="true"
    ></div>
    <aside
      [class.w-64]="isOpen"
      [class.-translate-x-full]="!isOpen"
      [class.translate-x-0]="isOpen"
      [class.lg:w-16]="!isOpen"
      class="fixed top-16 bottom-0 left-0 z-40 lg:static lg:top-auto lg:bottom-auto lg:translate-x-0 h-[calc(100dvh-4rem)] lg:h-full bg-white dark:bg-dark-bg-lighter border-r border-slate-200 dark:border-slate-700 transition-all duration-300 overflow-hidden flex flex-col shrink-0"
    >
      <div class="flex-1 py-4 space-y-1 px-2 overflow-y-auto">
        <a
          *ngFor="let item of navItems; trackBy: trackByNavItem"
          [routerLink]="item.route"
          (click)="onNavClick()"
          routerLinkActive="bg-stellar-blue/10 text-stellar-blue dark:text-stellar-blue-light border-stellar-blue"
          #rla="routerLinkActive"
          [class]="
            rla.isActive
              ? 'bg-stellar-blue/10 text-stellar-blue dark:text-stellar-blue-light border-stellar-blue'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 border-transparent'
          "
          class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors border-l-2"
        >
          <lucide-angular [img]="item.icon" class="w-5 h-5 shrink-0"></lucide-angular>
          <span *ngIf="isOpen" class="whitespace-nowrap">{{ item.label }}</span>
        </a>
      </div>
      <div class="hidden lg:block p-3 border-t border-slate-200 dark:border-slate-700">
        <button
          (click)="toggle()"
          class="flex items-center gap-2 px-3 py-2 w-full rounded-lg text-sm text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
        >
          <lucide-angular
            [img]="ChevronLeftIcon"
            [class.rotate-180]="!isOpen"
            class="w-4 h-4 transition-transform"
          ></lucide-angular>
          <span *ngIf="isOpen">Collapse</span>
        </button>
      </div>
    </aside>
  `,
})
export class SidebarComponent implements OnInit, OnDestroy {
  private readonly publicNavItems: NavItem[] = [
    { label: 'Explore Map', route: '/explore', icon: MapPin },
    { label: 'Projects', route: '/projects', icon: Leaf },
    { label: 'Liquidity Hub', route: '/marketplace', icon: ShoppingCart },
    { label: 'Governance', route: '/governance', icon: Vote },
    { label: 'Verify Certificate', route: '/verify', icon: BadgeCheck },
    { label: 'Sign In', route: '/auth/login', icon: LogIn },
  ];

  private readonly authNavItems: NavItem[] = [
    { label: 'Dashboard', route: '/dashboard', icon: LayoutDashboard },
    { label: 'Explore Map', route: '/explore', icon: MapPin },
    { label: 'Projects', route: '/projects', icon: Leaf },
    { label: 'Sensors', route: '/sensors', icon: Radio },
    { label: 'Credits', route: '/credits', icon: Coins },
    { label: 'Liquidity Hub', route: '/marketplace', icon: ShoppingCart },
    { label: 'Retirement', route: '/retirement', icon: ArrowLeftRight },
    { label: 'Verify Certificate', route: '/verify', icon: BadgeCheck },
    { label: 'Farmers', route: '/farmers', icon: Sprout },
    { label: 'Governance', route: '/governance', icon: Vote },
    { label: 'Admin', route: '/admin', icon: ShieldCheck },
    { label: 'Oracle Analytics', route: '/oracle/analytics', icon: Activity },
  ];

  protected navItems: NavItem[] = this.publicNavItems;

  protected isOpen = true;
  protected readonly ChevronLeftIcon = ChevronLeft;
  private destroy$ = new Subject<void>();

  constructor(private store: Store<AppState>) {}

  ngOnInit(): void {
    this.store
      .select(selectSidebarOpen)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (open) => {
          this.isOpen = open;
        },
      });

    this.store
      .select(selectIsAuthenticated)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (isAuth) => {
          this.navItems = isAuth ? this.authNavItems : this.publicNavItems;
        },
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  toggle(): void {
    this.store.dispatch(toggleSidebar());
  }

  onNavClick(): void {
    if (typeof window !== 'undefined' && window.innerWidth < 1024 && this.isOpen) {
      this.store.dispatch(toggleSidebar());
    }
  }

  trackByNavItem(_index: number, item: NavItem): string {
    return item.route;
  }
}
