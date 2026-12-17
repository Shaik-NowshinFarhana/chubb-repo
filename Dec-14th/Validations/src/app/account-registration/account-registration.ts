/*mport { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
export interface AccountRegistration {
  username: string;
  samplePassword: string;
  confirmSamplePassword: string;
}
@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-account-registration',
  styleUrl: './account-registration.css',
  templateUrl: './account-registration.html',
})
export class AccountRegistration {
 
  username: string = '';
  samplePassword: string = '';
  confirmSamplePassword: string = '';
  formStatus: string = 'INVALID';
  /* Registration handler 
  onRegister() {
    if(this.username && this.samplePassword && this.confirmSamplePassword) {
      if(this.username.includes(' '))
        {alert("username should not contain spaces"); return;}
      if(this.samplePassword === this.confirmSamplePassword) {
        alert('Registration successful!');
      } else {
        alert('Passwords do not match.');
      }
    } else {
      alert('Please fill all required fields.');
    }
    this.formStatus = this.username && this.samplePassword && this.confirmSamplePassword && this.samplePassword === this.confirmSamplePassword ? 'VALID' : 'INVALID';
  }
  
  get hasSpaces():boolean{
    return this.username.includes(' ');
  }
  get passwordsMatch(): boolean {
    return (
      this.samplePassword.length>0&&
      this.samplePassword != this.confirmSamplePassword);
  }
  get isFormValid(): boolean {
    return (this.username.trim().length > 0 &&
            this.samplePassword.length > 0 &&
            this.confirmSamplePassword.length > 0 &&
            this.samplePassword === this.confirmSamplePassword &&
            !this.hasSpaces);
  }
    updateStatus(): void {
    this.formStatus = this.isFormValid ? 'VALID' : 'INVALID';
  }
  onRegister(): void {
    if (this.isFormValid) {
      this.formStatus = 'SUBMITTED (VALID)';
    }
  }
}*/

import { Component } from '@angular/core';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';

@Component({
  selector: 'app-account-registration',
  imports: [ReactiveFormsModule],
  templateUrl: './account-registration.html',
  styleUrl: './account-registration.css'
})
export class AccountRegistration {

  registrationForm = new FormGroup({

    username: new FormControl('', [
      Validators.required,
      this.noSpaces
    ]),

    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6)
    ]),

    confirmPassword: new FormControl('', [
      Validators.required
    ]),

    mobileNumber: new
    
    FormControl('', [
      Validators.required,
      Validators.pattern('^[0-9]{10}$')
    ])

  }, {
    validators: this.passwordMatch
  });


  noSpaces(control: AbstractControl): ValidationErrors | null {

    if (control.value?.includes(' ')) { // null.includes(' ') will throw an error if control.value is null or undefined, so we use optional chaining (?.) to safely check for spaces
      return { spacesNotAllowed: true };
    }

    return null;
  }


  passwordMatch(control: AbstractControl): ValidationErrors | null {

    let password = control.get('password')?.value;

    let confirmPassword = control.get('confirmPassword')?.value;

    if (password !== confirmPassword) {
      return { passwordMismatch: true };
    }

    return null;
  }


  register() {
    if (this.registrationForm.valid) {
      console.log('Registration Successful');
    }
  }

}
