import { Component, inject } from '@angular/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Observable } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import { MatDrawer } from '@angular/material/sidenav';

@Component({
  selector: 'app-tenant-navigation',
  templateUrl: './tenant-navigation.component.html',
  styleUrl: './tenant-navigation.component.css',
  standalone: false,
})
export class TenantNavigationComponent {
  // private breakpointObserver = inject(BreakpointObserver);

  // isHandset$: Observable<boolean> = this.breakpointObserver.observe(Breakpoints.Handset).pipe(
  //   map((result) => result.matches),
  //   shareReplay(),
  // );
   private breakpointObserver = inject(BreakpointObserver);
  isMobileOrTablet = false;
  isHandset$: Observable<boolean> = this.breakpointObserver.observe(Breakpoints.Handset).pipe(
    map((result) => result.matches),
    shareReplay(),
  );
  isCollapsed = false;

toggleSidebar() {
  this.isCollapsed = !this.isCollapsed;
}

  ngOnInit() {
    this.breakpointObserver
      .observe([Breakpoints.Handset, Breakpoints.Tablet])
      .subscribe(result => {
        this.isMobileOrTablet = result.matches;
      });
  }

  onNavItemClick(drawer: MatDrawer) {
    if (this.isMobileOrTablet) {
      drawer.close();
    }
  }
}
