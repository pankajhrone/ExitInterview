import React, { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

type LayoutProps = {
  children: React.ReactNode;
};

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="flex flex-col min-h-screen bg-[#F5F8FA]">
      <div className="fixed top-0 left-0 right-0 z-50">
        <Header onMenuToggle={toggleSidebar} />
      </div>
      
      <div className="flex flex-1 mt-16">
        <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />
        
        <main className="flex-1 p-4 md:p-6 pt-5 lg:ml-64 transition-all duration-300">
          <div className="h-full">{children}</div>
        </main>
      </div>
    </div>
  );
};

export default Layout;