import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TenantDashboard } from './tenant-dashboard/tenant-dashboard';
import { TenantPayments } from './tenant-payments/tenant-payments';
import { TenantSettings } from './tenant-settings/tenant-settings';


const routes: Routes = [
  {path:"", component: TenantDashboard},
   {path:"tenant-payments", component: TenantPayments},
    {path:"tenant-settings", component: TenantSettings},

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
