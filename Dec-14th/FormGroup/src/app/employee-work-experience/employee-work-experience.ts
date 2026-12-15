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
  standalone:true,
  imports: [ReactiveFormsModule,JsonPipe],
  selector: 'app-employee-work-experience',
  styleUrl: './employee-work-experience.css',
  templateUrl: './employee-work-experience.html',
})


export class EmployeeWorkExperience {
 

  employeeForm=new FormGroup({
    employeeName:new FormControl('', Validators.required),
    email:new FormControl('', [Validators.required,Validators.email]),
    experience: new FormArray([
      this.createExperienceGroup()
    ])
    
  });


  createExperienceGroup(company='',designation=' ',years:number|null=null,salary:number|null=null):FormGroup{
    return new FormGroup({
    Companyname: new FormControl(company, Validators.required),
    Designation: new FormControl(designation, Validators.required),   
    yearsOfExperience:new FormControl(years, [Validators.required,Validators.min(0)]),
    PreviousSalary: new FormControl(salary, [Validators.required,Validators.min(0)])         
  });

  }

  get experiences(): FormArray {
    return this.employeeForm.get('experience') as FormArray;
  }
  
  addExperience() {
    this.experiences.push(this.createExperienceGroup());
  }
  
  removeExperience(index: number):void {
    if(this.experiences.length > 1) {
      this.experiences.removeAt(index);
    }
  }
  get totalExperience(): number {
    return this.experiences.controls.reduce((total, control) => {
      const years = Number(control.get('yearsOfExperience')?.value)||0;
      return total + years;
    }, 0);
  }

  onSubmit(){
    if(this.employeeForm.valid){
      console.log('Submitted Form data:', this.employeeForm.value);
      alert('Form submitted successfully!');
    }else{
      this.employeeForm.markAllAsTouched();
      alert('Please fill all required fields correctly.');
    }
  }
  
  
}
