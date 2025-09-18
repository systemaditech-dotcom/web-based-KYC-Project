import React, { useState } from 'react';
import Input from '../components/input';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const [fullName, setFullName] = useState('');
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSignup = async () => {

    
    if (!fullName || !userId || !password || !confirmPassword) {
      setError('All fields are required');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    // const newUser = {
    //   id: userId,
    //   password,
    //   fullName,
    //   role: 'client',
    // };

    // Get existing users from localStorage or initialize empty array
    // const existingUsers = JSON.parse(localStorage.getItem('users')) || [];

    // // Check if user ID already exists
    // const userExists = existingUsers.some(user => user.id === userId);
    // if (userExists) {
    //   setError('User ID already exists');
    //   return;
    // }

    // Add the new user to storage
    // existingUsers.push(newUser);
    // localStorage.setItem('users', JSON.stringify(existingUsers));


    // Send user login data to backend
    const kycData = new FormData();
    kycData.append("userId", userId);
    kycData.append("password", password);
    kycData.append("fullName", fullName);
    kycData.append("userType", "client");



    // const kycRes = await fetch("http://localhost:5000/api/KYC-NEW-USR-LOGIN", {
    //   method: "POST",
    //   body: kycData,
    // });

    const kycRes = await fetch("http://localhost:5000/api/KYC-NEW-USR-LOGIN", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId,
        password,
        fullName,
        userType: "client"
      }),
    });


    const kycResult = await kycRes.json();



    console.log("KYC Upload Result:", kycResult);



    // Redirect to login
    navigate("/registration-success");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded shadow">
        <h2 className="text-2xl font-bold mb-6 text-center">Client Sign Up</h2>

        <Input label="Full Name" type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} />
        <Input label="User ID" type="text" value={userId} onChange={(e) => setUserId(e.target.value)} />
        <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <Input label="Confirm Password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />

        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

        <button
          onClick={handleSignup}
          className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
        >
          Sign Up
        </button>

        <p className="text-sm text-center mt-4">
          Already have an account? <a href="/" className="text-indigo-600">Login</a>
        </p>
      </div>
    </div>
  );
};

export default Signup;
