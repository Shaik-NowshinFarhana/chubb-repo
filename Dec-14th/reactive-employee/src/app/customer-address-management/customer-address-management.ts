import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  FormArray,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-customer-address-management',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './customer-address-management.html',
  styleUrl: './customer-address-management.css'
})
export class CustomerAddressManagement {
  readonly maxAddresses = 5;

  employeeForm = new FormGroup({
    name: new FormControl('', Validators.required),
    mobile: new FormControl('', Validators.required), // Added missing mobile control
    Addresses: new FormArray<FormControl>([])            // Starts empty (or add 1 FormControl if you want 1 initial box)
  });

  get Address() {
    return this.employeeForm.controls.Addresses;
  }

  addAddress() {
    if (this.Address.length < this.maxAddresses) {
      this.Address.push(new FormControl('', Validators.required));
    }
  }

  removeAddress(index: number) {
    this.Address.removeAt(index);
  }

  clearAll() {
    this.Address.clear();       // Removes all address controls from the FormArray
    this.employeeForm.reset();  // Clears name & mobile inputs
  }

  submitForm() {
    if (this.employeeForm.valid) {
      console.log(this.employeeForm.value);
    }
  }
}
