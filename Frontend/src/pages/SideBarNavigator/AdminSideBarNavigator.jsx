import React from 'react';
import { useState } from 'react';
// import { useAuth } from '../../context/UseAuth';
// import { useNavigate } from 'react-router-dom';



import Navbar from '../../components/Navbar';
import Sidebar from '../../components/SideBar';
import Footer from '../../components/Footer';



import AdminDashboard from '../AdminDashboard';




const AdminSideBarNavigator = () => {
  // const { user, logout } = useAuth();
  // const navigate = useNavigate();


  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [view, setView] = useState('dashboard');


  const toggleSidebar = () => setSidebarOpen((prev) => !prev);




  return (
    <div className="p-6 min-h-[100vh] relative">

      <Navbar toggleSidebar={toggleSidebar} />
      <Sidebar open={sidebarOpen} setView={setView} toggleSidebar={toggleSidebar}  role="admin"  />



      <div className="p-6 overflow-y-auto">

        {view === 'dashboard' && <AdminDashboard />}

        {/* {view === 'status' && <ApplicationStatus />} */}


      </div>
      <Footer />
    </div>
  );
};

export default AdminSideBarNavigator;
