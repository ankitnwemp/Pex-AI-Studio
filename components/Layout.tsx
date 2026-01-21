
import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  PlusSquare, 
  Settings, 
  LogOut, 
  HelpCircle,
  ChevronRight,
  Bell
} from 'lucide-react';
import { CURRENT_USER } from '../constants';

interface LayoutProps {
  onLogout: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ onLogout }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'New Project', icon: PlusSquare, path: '/create-project' },
  ];

  return (
    <div className="flex h-screen bg-[#F8F9FA]">
      {/* Sidebar */}
      <aside className="w-64 bg-[#004526] text-white flex flex-col">
        <div className="p-6 flex items-center space-x-2">
          <div className="text-2xl font-bold tracking-tighter">
            BCG <span className="font-light text-green-300">| PEx AI</span>
          </div>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                location.pathname === item.path
                  ? 'bg-white/10 text-white'
                  : 'text-green-100 hover:bg-white/5'
              }`}
            >
              <item.icon className="w-5 h-5 mr-3" />
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="px-4 py-6 border-t border-green-800 space-y-2">
          <button className="w-full flex items-center px-4 py-2 text-sm text-green-100 hover:text-white transition-colors">
            <HelpCircle className="w-5 h-5 mr-3" />
            Instructions & Support
          </button>
          <button 
            onClick={() => {
              onLogout();
              navigate('/');
            }}
            className="w-full flex items-center px-4 py-2 text-sm text-green-100 hover:text-white transition-colors"
          >
            <LogOut className="w-5 h-5 mr-3" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shadow-sm z-10">
          <div className="flex items-center text-sm text-gray-500">
            <span>Company Selection</span>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-gray-900 font-medium">View Peer List</span>
          </div>

          <div className="flex items-center space-x-6">
            <div className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded">
              Beta Version
            </div>
            <button className="text-gray-400 hover:text-gray-600">
              <Bell className="w-5 h-5" />
            </button>
            <div className="flex items-center space-x-3 border-l pl-6 border-gray-200">
              <div className="text-right">
                <div className="text-sm font-semibold text-gray-900">{CURRENT_USER.name}</div>
                <div className="text-xs text-gray-500">{CURRENT_USER.role}</div>
              </div>
              <img 
                src={CURRENT_USER.avatar} 
                alt="Profile" 
                className="w-9 h-9 rounded-full ring-2 ring-green-500"
              />
            </div>
          </div>
        </header>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
