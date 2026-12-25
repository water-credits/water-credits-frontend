import { Component, OnInit, inject } from '@angular/core';
import { NgIf, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  LucideAngularModule,
  ShieldCheck,
  Search,
  ExternalLink,
  Droplets,
  AlertCircle,
} from 'lucide-angular';
import {
  RetirementService,
  PublicCertificateVerification,
} from '../../../core/services/retirement.service';

@Component({
  selector: 'app-certificate-verifier',
  standalone: true,
  imports: [NgIf, DatePipe, DecimalPipe, FormsModule, RouterLink, LucideAngularModule],
  template: `
    <div class="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 px-4">
      <div class="max-w-3xl mx-auto space-y-6">
        <div class="text-center space-y-2">
          <div
            class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-xs font-semibold"
          >
            <lucide-angular [img]="ShieldCheckIcon" class="w-4 h-4"></lucide-angular>
            Public Stellar On-Chain Audit Tool
          </div>
          <h1 class="text-3xl font-bold text-slate-900 dark:text-white">
            Water Stewardship Certificate Verifier
          </h1>
          <p class="text-sm text-slate-600 dark:text-slate-400">
            Verify permanent SEP-41 Volumetric Water Benefit Credit (VWBC) retirements anchored on
            Stellar Soroban.
          </p>
        </div>

        <form
          (ngSubmit)="verify()"
          class="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 flex gap-3 shadow-sm"
        >
          <input
            type="text"
            [(ngModel)]="query"
            name="query"
            placeholder="Enter Certificate UUID or Stellar Transaction Hash..."
            class="flex-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
          <button
            type="submit"
            [disabled]="loading || !query.trim()"
            class="inline-flex items-center gap-2 rounded-lg bg-sky-600 hover:bg-sky-700 disabled:opacity-50 px-5 py-2.5 text-sm font-medium text-white"
          >
            <lucide-angular [img]="SearchIcon" class="w-4 h-4"></lucide-angular>
            {{ loading ? 'Verifying...' : 'Verify' }}
          </button>
        </form>

        <div
          *ngIf="error"
          class="rounded-xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20 p-4 flex items-center gap-3 text-red-700 dark:text-red-300 text-sm"
        >
          <lucide-angular [img]="AlertIcon" class="w-5 h-5 flex-shrink-0"></lucide-angular>
          <span>{{ error }}</span>
        </div>

        <div
          *ngIf="result"
          class="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-5"
        >
          <div
            class="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4"
          >
            <div class="flex items-center gap-3">
              <div
                class="w-10 h-10 rounded-full flex items-center justify-center"
                [class.bg-emerald-100]="result.verified"
                [class.text-emerald-600]="result.verified"
                [class.bg-amber-100]="!result.verified"
                [class.text-amber-600]="!result.verified"
              >
                <lucide-angular [img]="DropletsIcon" class="w-5 h-5"></lucide-angular>
              </div>
              <div>
                <h2 class="text-lg font-semibold text-slate-900 dark:text-white">
                  {{ result.verified ? 'Verified On-Chain Retirement' : 'Pending Confirmation' }}
                </h2>
                <p class="text-xs text-slate-500 font-mono">{{ result.retirementId }}</p>
              </div>
            </div>
            <span
              class="px-3 py-1 rounded-full text-xs font-semibold"
              [class.bg-emerald-100]="result.verified"
              [class.text-emerald-800]="result.verified"
              [class.bg-amber-100]="!result.verified"
              [class.text-amber-800]="!result.verified"
            >
              {{ result.verified ? 'IMMUTABLE' : 'PENDING' }}
            </span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60">
              <div class="text-xs text-slate-500">Retired Water Benefit</div>
              <div class="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                {{ result.amountM3 | number: '1.2-4' }} m³
              </div>
              <div class="text-xs text-slate-500 mt-0.5">{{ result.unit }}</div>
            </div>

            <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60">
              <div class="text-xs text-slate-500">Retired On</div>
              <div class="text-base font-semibold text-slate-900 dark:text-white mt-0.5">
                {{ result.retiredAt | date: 'medium' }}
              </div>
              <div class="text-xs text-slate-500 mt-0.5">Purpose: {{ result.purpose }}</div>
            </div>

            <div
              *ngIf="result.project"
              class="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 sm:col-span-2"
            >
              <div class="text-xs text-slate-500">Watershed Project &amp; VWBA Methodology</div>
              <div class="font-semibold text-slate-900 dark:text-white mt-0.5">
                {{ result.project.name }}
              </div>
              <div class="text-xs text-slate-500 mt-1 flex flex-wrap gap-3">
                <span
                  >Methodology:
                  <strong class="font-mono">{{ result.project.methodology }}</strong></span
                >
                <span *ngIf="result.project.creditTokenAddress">
                  SEP-41 Token:
                  <strong class="font-mono">{{ result.project.creditTokenAddress }}</strong>
                </span>
              </div>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-3 pt-2">
            <a
              *ngIf="result.explorerUrl"
              [href]="result.explorerUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 text-sm font-medium text-sky-600 hover:text-sky-700"
            >
              View Transaction on Stellar Expert
              <lucide-angular [img]="ExternalLinkIcon" class="w-4 h-4"></lucide-angular>
            </a>
            <a
              *ngIf="result.certificateIpfsUri"
              [href]="result.certificateIpfsUri"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600 hover:text-emerald-700"
            >
              Inspect IPFS Evidence Bundle
              <lucide-angular [img]="ExternalLinkIcon" class="w-4 h-4"></lucide-angular>
            </a>
          </div>
        </div>

        <div class="text-center">
          <a routerLink="/explore" class="text-sm text-sky-600 hover:underline">
            Explore Verified Watershed Projects &rarr;
          </a>
        </div>
      </div>
    </div>
  `,
})
export class CertificateVerifierComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly retirementService = inject(RetirementService);

  protected readonly ShieldCheckIcon = ShieldCheck;
  protected readonly SearchIcon = Search;
  protected readonly ExternalLinkIcon = ExternalLink;
  protected readonly DropletsIcon = Droplets;
  protected readonly AlertIcon = AlertCircle;

  query = '';
  loading = false;
  error: string | null = null;
  result: PublicCertificateVerification | null = null;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.query = id;
      void this.verify();
    }
  }

  async verify(): Promise<void> {
    const trimmed = this.query.trim();
    if (!trimmed) return;
    this.loading = true;
    this.error = null;
    this.result = null;
    try {
      this.result = await this.retirementService.verifyCertificate(trimmed);
      this.router.navigate(['/verify', trimmed], { replaceUrl: true });
    } catch (err) {
      this.error =
        err instanceof Error ? err.message : 'Certificate could not be verified on-chain.';
    } finally {
      this.loading = false;
    }
  }
}
