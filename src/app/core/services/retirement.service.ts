import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { getApiError } from '../models/api-error.model';
import {
  Retirement,
  RetirementRequest,
  RetirementCertificate,
  RetirementPrepareResponse,
  RetirementSubmitRequest,
} from '../models/retirement.model';
import { PaginatedResponse } from '../models/pagination.model';

export interface PublicCertificateVerification {
  verified: boolean;
  retirementId: string;
  txHash: string;
  explorerUrl: string | null;
  amountM3: number;
  unit: string;
  purpose: string;
  retiredAt: string;
  certificateIpfsUri: string | null;
  project: {
    id: string;
    name: string;
    methodology: string;
    creditTokenAddress: string | null;
    latitude: number;
    longitude: number;
  } | null;
}

@Injectable({ providedIn: 'root' })
export class RetirementService {
  constructor(private api: ApiService) {}

  async getRetirements(params?: {
    page?: number;
    limit?: number;
  }): Promise<PaginatedResponse<Retirement>> {
    return this.api.get<PaginatedResponse<Retirement>>('/credits/retirements', { params });
  }

  async getRetirement(id: string): Promise<Retirement> {
    return this.api.get<Retirement>(`/credits/retirements/${id}/certificate`);
  }

  /**
   * Non-custodial Step 1: Request an unsigned SEP-41 `retire()` transaction XDR
   * from `POST /credits/retire/prepare` for Freighter / LOBSTR / xBull signing.
   */
  async prepareRetirement(data: RetirementRequest): Promise<RetirementPrepareResponse> {
    try {
      return await this.api.post<RetirementPrepareResponse>('/credits/retire/prepare', data);
    } catch (err: unknown) {
      const status = getApiError(err)?.status;
      if (status === 404) {
        const retirement = await this.api.post<Retirement>('/credits/retire', data);
        return { retirement };
      }
      throw err;
    }
  }

  /**
   * Non-custodial Step 3: Broadcast the wallet-signed retirement XDR to Stellar.
   */
  async submitRetirement(payload: RetirementSubmitRequest): Promise<Retirement> {
    return this.api.post<Retirement>('/credits/retire/submit', payload);
  }

  async getCertificate(id: string): Promise<RetirementCertificate> {
    return this.api.get<RetirementCertificate>(`/credits/retirements/${id}/certificate`);
  }

  /**
   * Publicly verify any Water Stewardship Certificate by UUID or Stellar tx hash.
   */
  async verifyCertificate(idOrTxHash: string): Promise<PublicCertificateVerification> {
    return this.api.get<PublicCertificateVerification>(
      `/credits/certificates/${encodeURIComponent(idOrTxHash)}/verify`,
    );
  }
}
