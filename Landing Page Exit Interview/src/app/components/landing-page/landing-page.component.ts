import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserCheck } from 'lucide-angular';
import { RegistrationFormComponent } from '../registration-form/registration-form.component';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [CommonModule, UserCheck, RegistrationFormComponent],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col">
      <header class="w-full py-6 px-4 md:px-8 bg-white shadow-sm">
        <div class="max-w-6xl mx-auto flex items-center">
          <lucide-icon name="user-check" class="h-8 w-8 text-blue-600 mr-3"></lucide-icon>
          <h1 class="text-2xl font-semibold text-gray-800">ExitTalk AI</h1>
        </div>
      </header>
      
      <main class="flex-grow flex items-center justify-center p-4 md:p-8">
        <div class="w-full max-w-4xl mx-auto grid md:grid-cols-2 gap-8 items-center">
          <div class="hidden md:block">
            <div class="space-y-6">
              <h2 class="text-3xl font-bold text-gray-800">Share Your Experience</h2>
              <p class="text-lg text-gray-600">
                Thank you for taking the time to participate in this exit interview. Your feedback is valuable to us and will help improve the workplace environment.
              </p>
              <div class="space-y-4">
                <div class="flex items-start">
                  <div class="bg-blue-100 p-2 rounded-full mr-3">
                    <lucide-icon name="user-check" class="h-5 w-5 text-blue-600"></lucide-icon>
                  </div>
                  <div>
                    <h3 class="font-medium text-gray-800">Confidential Conversation</h3>
                    <p class="text-gray-600">Your responses will be treated with utmost confidentiality</p>
                  </div>
                </div>
                <div class="flex items-start">
                  <div class="bg-blue-100 p-2 rounded-full mr-3">
                    <lucide-icon name="user-check" class="h-5 w-5 text-blue-600"></lucide-icon>
                  </div>
                  <div>
                    <h3 class="font-medium text-gray-800">AI-Powered Experience</h3>
                    <p class="text-gray-600">Our AI assistant will guide you through a natural conversation</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="bg-white p-6 md:p-8 rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl">
            <div class="mb-6 md:hidden">
              <h2 class="text-2xl font-bold text-gray-800">Share Your Experience</h2>
              <p class="text-gray-600 mt-2">
                Your feedback helps us improve the workplace environment.
              </p>
            </div>
            <app-registration-form></app-registration-form>
          </div>
        </div>
      </main>
      
      <footer class="w-full py-6 px-4 bg-white border-t border-gray-200">
        <div class="max-w-6xl mx-auto text-center text-gray-500 text-sm">
          © {{ currentYear }} ExitTalk AI. All rights reserved.
        </div>
      </footer>
    </div>
  `
})
export class LandingPageComponent {
  currentYear = new Date().getFullYear();
}