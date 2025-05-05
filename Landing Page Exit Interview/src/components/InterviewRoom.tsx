import React, { useEffect } from 'react';
import { UserRoundCheck, Building2, Mail, UserCircle, ArrowLeft } from 'lucide-react';

interface InterviewRoomProps {
  employeeData: {
    firstName: string;
    lastName: string;
    department: string;
    position: string;
    email: string;
  };
  onEnd: () => void;
}

const InterviewRoom: React.FC<InterviewRoomProps> = ({ employeeData, onEnd }) => {
  useEffect(() => {
    const handleCallEnd = () => {
      console.log('Call ended');
    };

    window.addEventListener('convai-widget-call-ended', handleCallEnd);
    return () => window.removeEventListener('convai-widget-call-ended', handleCallEnd);
  }, [employeeData]);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <header className="absolute top-0 left-0 right-0 py-4 px-6 bg-white/90 backdrop-blur-sm border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button 
              onClick={onEnd}
              className="p-2 hover:bg-blue-50 rounded-full transition-colors"
            >
              <ArrowLeft className="h-5 w-5 text-blue-600" />
            </button>
            <div className="flex items-center">
              <UserRoundCheck className="h-6 w-6 text-blue-600 mr-2" />
              <h1 className="text-xl font-semibold text-gray-800">ExitTalk AI</h1>
            </div>
          </div>
          <div className="text-sm text-gray-500">
            Interview Session
          </div>
        </div>
      </header>

      <div className="h-full pt-16 flex">
        <aside className="w-1/3 p-8 glass-panel h-full overflow-auto">
          <div className="space-y-6">
            <div className="text-center p-6">
              <div className="w-20 h-20 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <UserCircle className="h-12 w-12 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Employee Profile</h2>
              <p className="text-gray-500">Interview session details</p>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="detail-list-item">
                <UserCircle className="h-5 w-5 text-blue-600 mr-3" />
                <span className="info-label">Full Name:</span>
                <span className="info-value">{employeeData.firstName} {employeeData.lastName}</span>
              </div>
              
              <div className="detail-list-item">
                <Building2 className="h-5 w-5 text-blue-600 mr-3" />
                <span className="info-label">Department:</span>
                <span className="info-value">{employeeData.department}</span>
              </div>

              <div className="detail-list-item">
                <Building2 className="h-5 w-5 text-blue-600 mr-3" />
                <span className="info-label">Position:</span>
                <span className="info-value">{employeeData.position}</span>
              </div>
              
              <div className="detail-list-item">
                <Mail className="h-5 w-5 text-blue-600 mr-3" />
                <span className="info-label">Email:</span>
                <span className="info-value">{employeeData.email}</span>
              </div>
            </div>
          </div>
        </aside>

        <main className="flex-1 flex flex-col items-center justify-center p-8">
          <div className="pulse-ring mb-8">
            <div className="pulse-circle"></div>
          </div>
          
          <elevenlabs-convai 
            agent-id="q7TjwlWrduUiiIU2PoCI"
            style={{ margin: '0 auto' }}
          ></elevenlabs-convai>
        </main>
      </div>
    </div>
  );
};

export default InterviewRoom;