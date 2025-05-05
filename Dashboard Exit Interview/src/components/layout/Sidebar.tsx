import React, { useState } from 'react';
import { BarChart2, PieChart, LayoutDashboard, FileSpreadsheet, Settings, HelpCircle, MessageSquare, ChevronDown, ChevronRight, Activity, DoorOpen, Users } from 'lucide-react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const [isDashboardExpanded, setIsDashboardExpanded] = useState(true);
  const [isAnalysisExpanded, setIsAnalysisExpanded] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();
  
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  const params = new URLSearchParams(location.search);
  const isAnonymous = params.get('accesstype') === 'anonymous';
  const isGuest = !isAuthenticated && !isAnonymous;

  const linkClass = ({ isActive }: { isActive: boolean }) => `
    flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors
    ${isActive 
      ? 'bg-primary-800/50 text-secondary-500 border-l-2 border-secondary-500' 
      : 'text-primary-100 hover:bg-primary-800/30'}
  `;

  const submenuLinkClass = ({ isActive }: { isActive: boolean }) => `
    flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-colors ml-6
    ${isActive 
      ? 'bg-primary-800/50 text-secondary-500 border-l-2 border-secondary-500' 
      : 'text-primary-100 hover:bg-primary-800/30'}
  `;

  const isDashboardRoute = ['/dashboard', '/data', '/charts/bar', '/charts/pie'].includes(location.pathname);
  const isAnalysisRoute = ['/company-recommendation', '/sentiment-analysis', '/exit-reasons', '/manager-feedback'].includes(location.pathname);

  const handleDashboardClick = (e: React.MouseEvent) => {
    const buttonRect = (e.currentTarget as HTMLButtonElement).getBoundingClientRect();
    const clickX = e.clientX - buttonRect.left;
    
    if (clickX > buttonRect.width - 40) {
      setIsDashboardExpanded(!isDashboardExpanded);
    } else {
      navigate('/dashboard');
      onClose();
    }
  };

  const handleAnalysisClick = (e: React.MouseEvent) => {
    const buttonRect = (e.currentTarget as HTMLButtonElement).getBoundingClientRect();
    const clickX = e.clientX - buttonRect.left;
    
    if (clickX > buttonRect.width - 40) {
      setIsAnalysisExpanded(!isAnalysisExpanded);
    } else {
      navigate('/company-recommendation');
      onClose();
    }
  };

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={onClose}
        />
      )}
      
      <aside 
        className={`fixed top-16 bottom-0 left-0 w-64 bg-primary-900 shadow-xl z-30 transform transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <nav className="p-4 space-y-1">
          <div>
            <button
              onClick={handleDashboardClick}
              className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                isDashboardRoute ? 'bg-primary-800/50 text-secondary-500' : 'text-primary-100 hover:bg-primary-800/30'
              }`}
            >
              <LayoutDashboard size={18} className="mr-3" />
              <span className="flex-1">Dashboard</span>
              {isDashboardExpanded ? (
                <ChevronDown size={16} />
              ) : (
                <ChevronRight size={16} />
              )}
            </button>
            
            {isDashboardExpanded && (
              <div className="mt-1 space-y-1">
                <NavLink to="/data" className={submenuLinkClass} onClick={onClose}>
                  <FileSpreadsheet size={16} className="mr-3" />
                  Raw Data
                </NavLink>
                <NavLink to="/charts/bar" className={submenuLinkClass} onClick={onClose}>
                  <BarChart2 size={16} className="mr-3" />
                  Bar Charts
                </NavLink>
                <NavLink to="/charts/pie" className={submenuLinkClass} onClick={onClose}>
                  <PieChart size={16} className="mr-3" />
                  Pie Charts
                </NavLink>
              </div>
            )}
          </div>

          <div>
            <button
              onClick={handleAnalysisClick}
              className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                isAnalysisRoute ? 'bg-primary-800/50 text-secondary-500' : 'text-primary-100 hover:bg-primary-800/30'
              }`}
            >
              <MessageSquare size={18} className="mr-3" />
              <span className="flex-1">AI-Powered Analysis</span>
              {isAnalysisExpanded ? (
                <ChevronDown size={16} />
              ) : (
                <ChevronRight size={16} />
              )}
            </button>
            
            {isAnalysisExpanded && (
              <div className="mt-1 space-y-1">
                <NavLink to="/company-recommendation" className={submenuLinkClass} onClick={onClose}>
                  <MessageSquare size={16} className="mr-3" />
                  Company Recommendation
                </NavLink>
                <NavLink to="/sentiment-analysis" className={submenuLinkClass} onClick={onClose}>
                  <Activity size={16} className="mr-3" />
                  Sentiment Analysis
                </NavLink>
                <NavLink to="/exit-reasons" className={submenuLinkClass} onClick={onClose}>
                  <DoorOpen size={16} className="mr-3" />
                  Top Exit Reasons
                </NavLink>
                <NavLink to="/manager-feedback" className={submenuLinkClass} onClick={onClose}>
                  <Users size={16} className="mr-3" />
                  Manager Feedback
                </NavLink>
              </div>
            )}
          </div>

          {!isGuest && (
            <div className="pt-4 mt-4 border-t border-primary-800">
              <NavLink to="/settings" className={linkClass} onClick={onClose}>
                <Settings size={18} className="mr-3" />
                Settings
              </NavLink>
              <NavLink to="/help" className={linkClass} onClick={onClose}>
                <HelpCircle size={18} className="mr-3" />
                Help & Support
              </NavLink>
            </div>
          )}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;