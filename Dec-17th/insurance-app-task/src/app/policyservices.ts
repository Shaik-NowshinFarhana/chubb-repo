import { Injectable } from '@angular/core';

export interface Policy {
  id: number;
  name: string;
  type: string;
  premium: string;
  coverage: string;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class PolicyService {
  private policies: Policy[] = [
    {
      id: 1,
      name: 'Health Shield Plus',
      type: 'Health',
      premium: '$120 / month',
      coverage: '$500,000',
      description: 'Comprehensive medical coverage including hospitalization, doctor visits, and emergency care.'
    },
    {
      id: 2,
      name: 'Auto Protect Pro',
      type: 'Vehicle',
      premium: '$85 / month',
      coverage: '$100,000',
      description: 'Full protection for your car against accidents, theft, and natural disasters.'
    },
    {
      id: 3,
      name: 'SafeHome Basic',
      type: 'Home',
      premium: '$150 / month',
      coverage: '$750,000',
      description: 'Covers your home structure and personal belongings from fire, storms, and burglary.'
    }
  ];

  getPolicies(): Policy[] {
    return this.policies;
  }

  getPolicyById(id: number): Policy | undefined {
    return this.policies.find(p => p.id === id);
  }
}