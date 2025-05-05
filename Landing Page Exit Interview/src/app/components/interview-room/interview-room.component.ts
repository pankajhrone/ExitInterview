import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

interface EmployeeData {
  firstName: string;
  lastName: string;
  department: string;
  email: string;
}

@Component({
  selector: 'app-interview-room',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="fixed inset-0 bg-white">
      <div class="absolute top-4 right-4">
        <button 
          class="text-gray-500 hover:text-gray-700 p-2"
          (click)="reload()"
        >
          ×
        </button>
      </div>
      
      <div class="absolute top-4 left-4 text-sm text-gray-500">
        {{ employeeData.firstName }} {{ employeeData.lastName }} • {{ employeeData.department }}
      </div>

      <div class="w-full h-full flex items-center justify-center">
        <elevenlabs-convai 
          agent-id="LNHl0UjlYNK7g3Rjo4wT"
          class="w-full h-full flex items-center justify-center"
          [ngStyle]="{
            '--convai-widget-button-background': '#000000',
            '--convai-widget-button-color': '#ffffff',
            '--convai-widget-button-border-radius': '9999px',
            '--convai-widget-button-padding': '16px 32px',
            '--convai-widget-button-font-size': '16px',
            '--convai-widget-button-font-weight': '500',
            '--convai-widget-button-hover-transform': 'translateY(-1px)',
            '--convai-widget-button-active-transform': 'translateY(1px)',
            '--convai-widget-button-transition': 'all 0.2s ease',
            'height': '100vh',
            'width': '100vw',
            'display': 'flex',
            'alignItems': 'center',
            'justifyContent': 'center'
          }"
        ></elevenlabs-convai>
      </div>

      <div class="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-gray-400">
        In-development calls are 50% off.
      </div>
    </div>
  `
})
export class InterviewRoomComponent {
  @Input() employeeData!: EmployeeData;
  @Output() onEnd = new EventEmitter<void>();

  reload() {
    window.location.reload();
  }
}