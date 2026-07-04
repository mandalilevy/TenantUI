import { Component } from '@angular/core';

@Component({
  selector: 'app-tenant-payments',
  standalone: false,
  templateUrl: './tenant-payments.html',
  styleUrl: './tenant-payments.css',
})
export class TenantPayments {
   displayedColumns = [
    'reference',
    'date',
    'amount',
    'method',
    'status',
    'actions'
  ];

  payments = [

    {
      reference: 'QHZ8KJ72L',
      date: '05 Jun 2026',
      amount: 15000,
      method: 'M-Pesa',
      status: 'Paid'
    },

    {
      reference: 'PXA82LK9D',
      date: '05 May 2026',
      amount: 15000,
      method: 'M-Pesa',
      status: 'Paid'
    },

    {
      reference: 'KMN29FD8Q',
      date: '05 Apr 2026',
      amount: 15000,
      method: 'Bank Transfer',
      status: 'Paid'
    },

    {
      reference: 'RTY83HS2P',
      date: '05 Jul 2026',
      amount: 15000,
      method: 'Pending',
      status: 'Pending'
    }

  ];
}
