import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, ShieldCheck, FileText, UserCircle, LogOut, Layers } from 'lucide-react';
import clsx from 'clsx';

const Sidebar = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  const menuItems = [
    { name: 'Overview', path: '/', icon: LayoutDashboard },
    { name: 'Users', path: '/users', icon: Users },
    { name: 'Committees', path: '/committees', icon: Layers },
    { name: 'Verification', path: '/verification', icon: ShieldCheck },
    { name: 'Reports', path: '/reports', icon: FileText },
  ];

  return (
    <div className="w-64 bg-admin-sidebar text-white flex flex-col transition-all duration-300">
      <div className="h-16 flex items-center px-6 font-bold text-xl border-b border-gray-700 tracking-wider">
        <span className="text-blue-400 mr-2">Trust</span>Com
      </div>
      
      <div className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
        <div className="text-xs text-gray-400 uppercase tracking-wider mb-4 px-2">Menu</div>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPath === item.path;
          
          return (
            <Link
              key={item.name}
              to={item.path}
              className={clsx(
                "flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 group",
                isActive 
                  ? "bg-admin-active text-white shadow-md" 
                  : "text-gray-300 hover:bg-admin-hover hover:text-white"
              )}
            >
              <Icon className={clsx("w-5 h-5 mr-3", isActive ? "text-blue-200" : "text-gray-400 group-hover:text-blue-300")} />
              <span className="font-medium text-sm">{item.name}</span>
            </Link>
          );
        })}

        <div className="text-xs text-gray-400 uppercase tracking-wider mt-8 mb-4 px-2">Settings</div>
        
        <Link to="/profile" className="flex items-center px-3 py-2.5 rounded-lg text-gray-300 hover:bg-admin-hover hover:text-white transition-all duration-200 group">
          <UserCircle className="w-5 h-5 mr-3 text-gray-400 group-hover:text-blue-300" />
          <span className="font-medium text-sm">User Portal</span>
        </Link>
      </div>
      
      <div className="p-4 border-t border-gray-700">
        <button className="flex w-full items-center px-3 py-2.5 rounded-lg text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all duration-200">
          <LogOut className="w-5 h-5 mr-3" />
          <span className="font-medium text-sm">Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
