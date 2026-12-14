import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

export interface ContactInquiry {
  fullName: string;
  email: string;
  topic: string;
  message: string;
}

@Component({
  selector: 'app-contact-us',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact-us.html',
  styleUrl: './contact-us.css'
})



export class ContactUs {
  topics: string[] = [
    'Order & Delivery Support',
    'Product & Pricing Question',
    'Returns & Refunds',
    'General Feedback'
  ];

  contactModel: ContactInquiry = {
    fullName: '',
    email: '',
    topic: 'Order & Delivery Support',
    message: ''
  };

  submitted = false;
  lastSubmittedData: ContactInquiry | null = null;

  onSubmit(form: NgForm) {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    this.lastSubmittedData = { ...this.contactModel };
    this.submitted = true;

    // Reset form controls & model values for the next inquiry
    form.resetForm({
      fullName: '',
      email: '',
      topic: 'Order & Delivery Support',
      message: ''
    });
  }
}