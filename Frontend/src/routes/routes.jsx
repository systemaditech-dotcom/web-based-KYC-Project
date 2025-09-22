import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// import Home from './pages/home';
import Login from '../pages/login';
import Signup from '../pages/signup';

import ClientDashboard from '../pages/SideBarNavigator/ClientSideBarNavigator';
import CheckerDashboard from '../pages/SideBarNavigator/CheckerSideBarNavigator';
import AdminDashboard from '../pages/SideBarNavigator/AdminSideBarNavigator';
import CheckerUserVerification from '../pages/CheckerUserVerification';

import RegistrationSuccess from '../components/registrationSuccessfull';

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/SideBarNavigator/admin" element={<AdminDashboard />} />
        <Route path="/SideBarNavigator/checker" element={<CheckerDashboard />} />
        <Route path="/SideBarNavigator/client" element={<ClientDashboard />} />
        <Route path="/registration-success" element={<RegistrationSuccess />} />
        <Route path="/CheckerUserVerification" element={<CheckerUserVerification />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;
