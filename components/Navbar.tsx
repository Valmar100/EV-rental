
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Car, Info, Calendar, LayoutDashboard } from 'lucide-react';

const Navbar: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: Car },
    { path: '/book', label: 'Book', icon: Calendar },
    { path: '/faq', label: 'FAQ', icon: Info },
    { path: '/admin', label: 'Admin', icon: LayoutDashboard },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10 px-6 py-4 flex justify-between items-center">
      <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tighter hover:text-red-500 transition-colors">
        <div className="bg-white text-black p-1 rounded">
          <Car size={20} />
        </div>
        TESLA<span className="font-light">RENT</span>
      </Link>
      
      <div className="flex gap-6">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                isActive ? 'text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              <Icon size={16} />
              <span className="hidden sm:inline">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default Navbar;
