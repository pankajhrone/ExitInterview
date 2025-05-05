import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ChevronRight } from 'lucide-angular';
import { InterviewRoomComponent } from '../interview-room/interview-room.component';

@Component({
  selector: 'app-registration-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ChevronRight, InterviewRoomComponent],
  template: `
    <ng-container *ngIf="!showInterview; else interviewRoom">
      <form [formGroup]="registrationForm" (ngSubmit)="onSubmit()" class="space-y-5">
        <h3 class="text-xl font-medium text-gray-900 mb-4">Registration Details</h3>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label for="firstName" class="block text-sm font-medium text-gray-700 mb-1">
              First Name <span class="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="firstName"
              formControlName="firstName"
              placeholder="John"
              class="w-full px-4 py-2.5 rounded-lg border"
              [ngClass]="{'border-red-500': isFieldInvalid('firstName'), 'border-gray-300': !isFieldInvalid('firstName')}"
            >
            <p *ngIf="isFieldInvalid('firstName')" class="mt-1 text-sm text-red-600">
              First name is required
            </p>
          </div>
          
          <div>
            <label for="lastName" class="block text-sm font-medium text-gray-700 mb-1">
              Last Name <span class="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="lastName"
              formControlName="lastName"
              placeholder="Doe"
              class="w-full px-4 py-2.5 rounded-lg border"
              [ngClass]="{'border-red-500': isFieldInvalid('lastName'), 'border-gray-300': !isFieldInvalid('lastName')}"
            >
            <p *ngIf="isFieldInvalid('lastName')" class="mt-1 text-sm text-red-600">
              Last name is required
            </p>
          </div>
        </div>
        
        <div>
          <label for="department" class="block text-sm font-medium text-gray-700 mb-1">
            Department <span class="text-red-500">*</span>
          </label>
          <select
            id="department"
            formControlName="department"
            class="w-full px-4 py-2.5 rounded-lg border"
            [ngClass]="{'border-red-500': isFieldInvalid('department'), 'border-gray-300': !isFieldInvalid('department')}"
          >
            <option value="" disabled>Select your department</option>
            <option *ngFor="let dept of departments" [value]="dept">{{ dept }}</option>
          </select>
          <p *ngIf="isFieldInvalid('department')" class="mt-1 text-sm text-red-600">
            Department is required
          </p>
        </div>
        
        <div>
          <label for="email" class="block text-sm font-medium text-gray-700 mb-1">
            Company Email <span class="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            formControlName="email"
            placeholder="john.doe@company.com"
            class="w-full px-4 py-2.5 rounded-lg border"
            [ngClass]="{'border-red-500': isFieldInvalid('email'), 'border-gray-300': !isFieldInvalid('email')}"
          >
          <p *ngIf="isFieldInvalid('email')" class="mt-1 text-sm text-red-600">
            Please enter a valid company email
          </p>
        </div>
        
        <div class="pt-2">
          <button
            type="submit"
            [disabled]="isSubmitting || registrationForm.invalid"
            class="w-full bg-blue-600 text-white py-2.5 px-4 rounded-lg font-medium flex items-center justify-center"
            [ngClass]="{'opacity-70 cursor-not-allowed': isSubmitting || registrationForm.invalid, 'hover:bg-blue-700': !isSubmitting && !registrationForm.invalid}"
          >
            <ng-container *ngIf="isSubmitting; else submitButton">
              <span class="flex items-center">
                <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </span>
            </ng-container>
            <ng-template #submitButton>
              <span class="flex items-center">
                Continue to Interview
                <lucide-icon name="chevron-right" class="ml-1 h-5 w-5"></lucide-icon>
              </span>
            </ng-template>
          </button>
        </div>
        
        <p class="text-center text-sm text-gray-500 mt-4">
          By continuing, you agree to our privacy policy and terms of service.
        </p>
      </form>
    </ng-container>
    
    <ng-template #interviewRoom>
      <app-interview-room
        [employeeData]="registrationForm.value"
        (onEnd)="showInterview = false"
      ></app-interview-room>
    </ng-template>
  `
})
export class RegistrationFormComponent {
  registrationForm: FormGroup;
  isSubmitting = false;
  showInterview = false;

  departments = [
    'Engineering',
    'Product',
    'Design',
    'Marketing',
    'Sales',
    'Customer Support',
    'Finance',
    'Human Resources',
    'Operations',
    'Research & Development',
    'Other'
  ];

  constructor(private fb: FormBuilder) {
    this.registrationForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      department: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.registrationForm.get(fieldName);
    return field ? field.invalid && (field.dirty || field.touched) : false;
  }

  async onSubmit() {
    if (this.registrationForm.invalid) {
      return;
    }

    this.isSubmitting = true;

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      this.showInterview = true;
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      this.isSubmitting = false;
    }
  }
}