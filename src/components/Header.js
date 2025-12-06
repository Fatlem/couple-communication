import React from 'react';
import { Heart, MessageCircle, BookOpen, Home, LogOut } from 'lucide-react';
import { PAGES } from '../utils/constants';

function Header({ currentPage, setCurrentPage, onLogout, currentUser }) {
  const navItems = [
    { name: 'Home', page: PAGES.HOME, icon: Home },
    { name: 'Chat', page: PAGES.CHAT, icon: MessageCircle },
    { name: 'Notes', page: PAGES.NOTES, icon: BookOpen },
    { name: 'Tips', page: PAGES.TIPS, icon: Heart },
    { name: 'About', page: PAGES.ABOUT, icon: Heart }
  ];

  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <Heart className="text-pink-500" size={32} fill="currentColor" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              Love Connect
            </h1>
          </div>
          
          <nav className="hidden md:flex gap-6">
            {navItems.map(item => (
              <button
                key={item.page}
                onClick={() => setCurrentPage(item.page)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  currentPage === item.page
                    ? 'bg-pink-500 text-white'
                    : 'text-gray-600 hover:bg-pink-100'
                }`}
              >
                <item.icon size={18} />
                {item.name}
              </button>
            ))}
          </nav>
          
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Hi, {currentUser}!</span>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;