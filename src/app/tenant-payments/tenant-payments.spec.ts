import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TenantPayments } from './tenant-payments';

describe('TenantPayments', () => {
  let component: TenantPayments;
  let fixture: ComponentFixture<TenantPayments>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TenantPayments],
    }).compileComponents();

    fixture = TestBed.createComponent(TenantPayments);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
