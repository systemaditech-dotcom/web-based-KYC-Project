// src/pages/dashboards/components/Navbar.jsx

import React from 'react';
import { useAuth } from '../context/UseAuth';
import { useNavigate } from 'react-router-dom';




function Navbar({ toggleSidebar }) {
  // const { user } = useAuth(); // get the logged-in user
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Determine dashboard title
  const getDashboardTitle = () => {
    // if (!user) return 'KYC Dashboard';

    if (!user) return 'Aditek KYC';

    // switch (user.role) {
    //   case 'admin':
    //     return 'Admin Dashboard';
    //   case 'checker':
    //     return 'Checker Dashboard';
    //   case 'client':
    //     return 'Client Dashboard';
    //   default:
    //     return 'KYC Dashboard';
    // }

    return "Aditek KYC"

  };

  return (
    <header className="bg-white shadow-md px-4 py-3 flex items-center justify-between sticky top-0 z-50">
      {/* Left - Hamburger + Title */}
      <div className="flex items-center">
        <button
          onClick={toggleSidebar}
          className="text-2xl mr-4 focus:outline-none"
        >
          ☰
        </button>
        <span className="text-xl font-bold text-gray-800">
          {getDashboardTitle()}
        </span>
      </div>

      {/* Right - Nav Links (optional desktop) */}
      <nav className="hidden md:flex md:justify-center md:items-center space-x-6 text-gray-600">
        <a href="#" className="hover:text-blue-600">
          Home
        </a>
        <a href="#" className="hover:text-blue-600">
          About
        </a>
        <a href="#" className="hover:text-blue-600">
          Contact
        </a>
        <a href="#" className="hover:text-blue-600">
          Notifications
        </a>
        <a href="#" className="hover:text-blue-600">
          Help
        </a>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-2 py-2 rounded hover:bg-red-600 cursor-pointer"
        >
          Logout
        </button>
      </nav>
    </header>
  );
}

export default Navbar;
