import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';

import { TenantNavigationComponent } from './tenant-navigation.component';

describe('TenantNavigationComponent', () => {
  let component: TenantNavigationComponent;
  let fixture: ComponentFixture<TenantNavigationComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TenantNavigationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should compile', () => {
    expect(component).toBeTruthy();
  });
});
