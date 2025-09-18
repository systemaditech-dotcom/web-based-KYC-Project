import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// import { AuthProvider } from './context/AuthProvider'; // ✅ Make sure this is correct

import AuthProvider from './context/AuthProvider';


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider> {/* ✅ You must wrap your app in this */}
      <App />
    </AuthProvider>
  </React.StrictMode>
);
