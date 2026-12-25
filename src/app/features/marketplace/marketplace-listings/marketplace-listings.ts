import { Component, OnInit, inject } from '@angular/core';
import { NgIf, NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {
  LucideAngularModule,
  ExternalLink,
  Droplets,
  Flame,
  ArrowLeftRight,
  ShieldCheck,
} from 'lucide-angular';
import { ProjectsService } from '../../../core/services/projects.service';
import { Project } from '../../../core/models/project.model';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge';
import { StellarAddressPipe } from '../../../shared/pipes/stellar-address.pipe';
import { environment } from '../../../../environments/environment';

/**
 * Stellar Native SEP-41 Water Credit Liquidity Hub.
 *
 * Replaces the deprecated siloed custom orderbook with direct Stellar ecosystem
 * composability: every verified watershed project deploys a standard SEP-41
 * credit token tradable against Stellar USDC on Soroswap / Stellar DEX and
 * non-custodially retirable for on-chain Water Stewardship Certificates.
 */
@Component({
  selector: 'app-marketplace-listings',
  standalone: true,
  imports: [
    NgIf,
    NgFor,
    FormsModule,
    RouterLink,
    LucideAngularModule,
    StatusBadgeComponent,
    StellarAddressPipe,
  ],
  template: `
    <div class="space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-bold text-slate-900 dark:text-white">
            Stellar SEP-41 Liquidity Hub
          </h1>
          <p class="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Acquire verified VWBA v2.0 Volumetric Water Benefit Credits (1 VWBC = 1 m³) via native
            Stellar USDC &amp; Soroswap liquidity, or retire credits for on-chain ESG certificates.
          </p>
        </div>
        <div class="flex items-center gap-3">
          <a routerLink="/verify" class="btn btn-ghost inline-flex items-center gap-2">
            <lucide-angular [img]="ShieldCheckIcon" class="w-4 h-4"></lucide-angular>
            Verify Certificate
          </a>
          <a routerLink="/retirement/new" class="btn btn-primary inline-flex items-center gap-2">
            <lucide-angular [img]="FlameIcon" class="w-4 h-4"></lucide-angular>
            Retire Credits
          </a>
        </div>
      </div>

      <div
        class="rounded-xl border border-sky-200 dark:border-sky-900 bg-sky-50/70 dark:bg-sky-950/40 p-4 text-sm text-sky-900 dark:text-sky-200 flex items-start gap-3"
      >
        <lucide-angular
          [img]="ArrowLeftRightIcon"
          class="w-5 h-5 mt-0.5 flex-shrink-0"
        ></lucide-angular>
        <div>
          <strong>Composable by design:</strong> Each watershed project issues a strict
          <strong>SEP-41</strong> Soroban token (7 decimals, 1.0000000 = 1,000 L verified additional
          water benefit). Secondary trades settle directly in <strong>Stellar USDC</strong> through
          Stellar DEX / Soroswap — enabling Freighter, LOBSTR, xBull, and SEP-24 local fiat payouts
          for watershed stewards.
        </div>
      </div>

      <div *ngIf="loading" class="text-sm text-slate-500 py-8 text-center">
        Loading deployed SEP-41 watershed credit tokens...
      </div>

      <div
        *ngIf="!loading && projects.length === 0"
        class="card p-8 text-center text-slate-500 space-y-2"
      >
        <lucide-angular [img]="DropletsIcon" class="w-8 h-8 mx-auto opacity-60"></lucide-angular>
        <p class="font-medium text-slate-700 dark:text-slate-300">
          No active watershed credit tokens listed yet.
        </p>
        <p class="text-xs">
          Register a project and complete its first VWBA MRV verification round.
        </p>
      </div>

      <div
        *ngIf="!loading && projects.length > 0"
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        <div
          *ngFor="let project of projects"
          class="card p-5 flex flex-col justify-between space-y-4 border border-slate-200 dark:border-slate-800"
        >
          <div class="space-y-2">
            <div class="flex items-start justify-between gap-2">
              <h2 class="font-semibold text-slate-900 dark:text-white leading-snug">
                {{ project.name }}
              </h2>
              <app-status-badge [status]="project.status"></app-status-badge>
            </div>
            <div class="text-xs text-slate-500 space-y-1">
              <div>
                Methodology:
                <span class="font-mono text-slate-700 dark:text-slate-300">{{
                  project.methodology
                }}</span>
              </div>
              <div>Area: {{ project.areaHectares }} ha</div>
              <div *ngIf="project.creditTokenAddress">
                SEP-41 Contract:
                <span class="font-mono text-slate-700 dark:text-slate-300">{{
                  project.creditTokenAddress | stellarAddress
                }}</span>
              </div>
            </div>
          </div>

          <div
            class="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100 dark:border-slate-800"
          >
            <a
              *ngIf="project.creditTokenAddress"
              [href]="explorerUrl(project.creditTokenAddress)"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-ghost btn-sm inline-flex items-center gap-1"
            >
              Stellar Expert
              <lucide-angular [img]="ExternalLinkIcon" class="w-3.5 h-3.5"></lucide-angular>
            </a>
            <a
              *ngIf="project.creditTokenAddress"
              href="https://app.soroswap.finance/swap"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-ghost btn-sm inline-flex items-center gap-1"
            >
              Trade USDC
              <lucide-angular [img]="ArrowLeftRightIcon" class="w-3.5 h-3.5"></lucide-angular>
            </a>
            <a
              [routerLink]="['/retirement/new']"
              [queryParams]="{ projectId: project.id }"
              class="btn btn-primary btn-sm ml-auto"
            >
              Retire
            </a>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class MarketplaceListingsComponent implements OnInit {
  private readonly projectsService = inject(ProjectsService);

  protected readonly ExternalLinkIcon = ExternalLink;
  protected readonly DropletsIcon = Droplets;
  protected readonly FlameIcon = Flame;
  protected readonly ArrowLeftRightIcon = ArrowLeftRight;
  protected readonly ShieldCheckIcon = ShieldCheck;

  projects: Project[] = [];
  loading = true;

  async ngOnInit(): Promise<void> {
    try {
      const res = await this.projectsService.getProjects({ limit: 50 });
      this.projects = res.data ?? [];
    } catch {
      this.projects = [];
    } finally {
      this.loading = false;
    }
  }

  explorerUrl(contractId: string): string {
    const net = environment.stellarNetwork === 'public' ? 'public' : 'testnet';
    return `https://stellar.expert/explorer/${net}/contract/${contractId}`;
  }
}
