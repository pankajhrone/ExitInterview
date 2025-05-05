import React from 'react';
import { UserRoundCheck } from 'lucide-react';
import RegistrationForm from './RegistrationForm';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col">
      <header className="w-full py-6 px-4 md:px-8 bg-white shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center">
          <UserRoundCheck className="h-8 w-8 text-blue-600 mr-3" />
          <h1 className="text-2xl font-semibold text-gray-800">ExitTalk AI</h1>
        </div>
      </header>
      
      <main className="flex-grow flex items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-4xl mx-auto grid md:grid-cols-2 gap-8 items-center">
          <div className="hidden md:block">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-800">Share Your Experience</h2>
              <p className="text-lg text-gray-600">
                Thank you for taking the time to participate in this exit interview. Your feedback is valuable to us and will help improve the workplace environment.
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-blue-100 p-2 rounded-full mr-3">
                    <UserRoundCheck className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-800">Confidential Conversation</h3>
                    <p className="text-gray-600">Your responses will be treated with utmost confidentiality</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-blue-100 p-2 rounded-full mr-3">
                    <UserRoundCheck className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-800">AI-Powered Experience</h3>
                    <p className="text-gray-600">Our AI assistant will guide you through a natural conversation</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl">
            <div className="mb-6 md:hidden">
              <h2 className="text-2xl font-bold text-gray-800">Share Your Experience</h2>
              <p className="text-gray-600 mt-2">
                Your feedback helps us improve the workplace environment.
              </p>
            </div>
            <RegistrationForm />
          </div>
        </div>
      </main>
      
      <footer className="w-full py-6 px-4 bg-white border-t border-gray-200">
        <div className="max-w-6xl mx-auto text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} ExitTalk AI. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;