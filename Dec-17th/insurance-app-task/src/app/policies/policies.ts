import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Policy, PolicyService } from '../policyservices';

@Component({
  selector: 'app-policies',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './policies.html'
})
export class Policies implements OnInit {
  policies: Policy[] = [];

  constructor(private policyService: PolicyService) {}

  ngOnInit(): void {
    this.policies = this.policyService.getPolicies();
  }
}