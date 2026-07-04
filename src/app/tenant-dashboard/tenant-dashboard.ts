import { Component } from '@angular/core';

@Component({
  selector: 'app-tenant-dashboard',
  standalone: false,
  templateUrl: './tenant-dashboard.html',
  styleUrl: './tenant-dashboard.css',
})
export class TenantDashboard {
   payments = [
    {
      reference: 'QHZ8KJ72L',
      date: '05 Jun 2026',
      amount: 15000,
      method: 'M-Pesa',
      status: 'Paid'
    },
    {
      reference: 'KMD7H2P9X',
      date: '05 May 2026',
      amount: 15000,
      method: 'M-Pesa',
      status: 'Paid'
    },
    {
      reference: 'PXA82LK9D',
      date: '05 Apr 2026',
      amount: 15000,
      method: 'Bank Transfer',
      status: 'Paid'
    }
  ];

  columns = [
    'reference',
    'date',
    'amount',
    'method',
    'status'
  ];

}
