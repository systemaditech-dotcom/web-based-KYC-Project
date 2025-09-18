
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/UseAuth';
import { authenticateUser } from '../utils/auth';


const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');


  const handleLogin = async (e) => {
    e.preventDefault();

    const user = await authenticateUser(userId, password);

    // console.log(user);

    if (user) {
      login(user); // store user in context

      // console.log(user.userType);
      // Redirect based on role

      switch (user.userType) {
        case 'admin':
          navigate('/SideBarNavigator/admin');
          break;
        case 'checker':
          navigate('/SideBarNavigator/checker');
          break;
        case 'client':
          navigate('/SideBarNavigator/client');
          break;
        default:
          setError('Invalid role');
      }
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-6 rounded shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-semibold mb-4 text-center">Login</h2>

        {error && <p className="text-red-500 mb-2">{error}</p>}

        <input
          type="text"
          placeholder="User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          className="w-full mb-4 p-2 border rounded"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-4 p-2 border rounded"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Log In
        </button>
        {
          <p className="text-sm text-center mt-4">
            Don’t have an account? <a href="/signup" className="text-indigo-600">Sign up</a>
          </p>
        }
      </form>
    </div>
  );
};

export default Login;
