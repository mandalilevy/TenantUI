import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-tenant-settings',
  standalone: false,
  templateUrl: './tenant-settings.html',
  styleUrl: './tenant-settings.css',
})
export class TenantSettings {
  passwordForm: FormGroup;

  tenant = {
    name: 'John Mwangi',
    email: 'johnmwangi@email.com',
    unit: 'A-12',
    property: 'Riverside Apartments'
  };

  constructor(private fb: FormBuilder) {

    this.passwordForm = this.fb.group({
      currentPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    });

  }

  changePassword() {

    if (this.passwordForm.invalid) return;

    const { newPassword, confirmPassword } = this.passwordForm.value;

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    console.log("Password updated:", this.passwordForm.value);

    alert("Password updated successfully");
    this.passwordForm.reset();
  }

}
