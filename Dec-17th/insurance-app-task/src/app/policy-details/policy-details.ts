import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Policy, PolicyService } from '../policyservices';

@Component({
  selector: 'app-policy-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './policy-details.html'
})
export class PolicyDetails implements OnInit {
  policy?: Policy;

  constructor(
    private route: ActivatedRoute,
    private policyService: PolicyService
  ) {}

  ngOnInit(): void {
    // Read the ':id' parameter from the URL
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const id = Number(idParam);
      this.policy = this.policyService.getPolicyById(id);
    }
  }
}