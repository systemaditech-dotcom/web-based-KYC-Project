import React, { useState, useEffect } from "react";

const AdminDashboard = () => {

  const [datail, setDatail] = useState(null);
  const [userInfo, setUserInfo] = useState(null);
  const [checkertInfo, setCheckerInfo] = useState(null);

  const fetchUserCounts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/usr-count");
      const data = await res.json();
      // console.log("User counts:", data);
      setDatail(data);

      // Example usage
      // console.log("Approved Clients:", data.approved);
      // console.log("Pending Clients:", data.pending);
      // console.log("Rejected Clients:", data.rejected);
      // console.log("Checker Users:", data.checkers);
      // console.log("Client Users:", data.clients);
    } catch (err) {
      console.error("Error fetching user counts:", err);
    }
  };


  const fetchUserInfo = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/getUserInfoAdmin");
      const data = await res.json();
      // console.log("User data:", data);
      setUserInfo(data);
    } catch (err) {
      console.error("Error featching user counts:", err);
    }
  }

  const fetchCheckerInfo = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/getCheckerInfo");
      const data = await res.json();
      // console.log("User data:", data);
      setCheckerInfo(data);
    } catch (err) {
      console.error("Error featching user counts:", err);
    }
  }

  useEffect(() => {
    fetchUserCounts();
    fetchUserInfo();
    fetchCheckerInfo();
  }, []);


  const applications = userInfo ? userInfo : [];
  // console.log(applications);

  // const dataformat = (datetime) => {
  //   const formatted = new Date(datetime).toLocaleDateString("en-GB");
  //   return formatted;
  // }


  const totalUsers = (datail?.checkers ?? 0) + (datail?.clients ?? 0);


  const stats = {
    totalUsers: totalUsers,
    totalCheckers: datail?.checkers ?? 0,
    totalApplications: datail?.clients ?? 0,
    pending: datail?.pending ?? 0,
    approved: datail?.approved ?? 0,
    rejected: datail?.rejected ?? 0,
  };

  // useEffect(() => {
  //   fetch("http://localhost:5000/api/users-mysql")
  //     .then((res) => res.json())
  //     .then((data) => console.log("MySQL Users:", data));

  //   fetch("http://localhost:5000/api/users-mongo")
  //     .then((res) => res.json())
  //     .then((data) => console.log("MongoDB Users:", data));
  // }, []);






  const checkers = checkertInfo ? checkertInfo : [];

  // const applications = [
  //   { id: "APP-101", client: "John Doe", status: "Pending Checker Review" },
  //   { id: "APP-102", client: "Alice Smith", status: "Approved by Checker" },
  //   { id: "APP-103", client: "Mark Lee", status: "Rejected by Checker" },
  // ];

  const handleAddChecker = async () => {
    try {
      // const data = new FormData();
      const input = prompt("Enter details (UserID, Password, Full Name) separated by commas:");
      let userId, password, fullName;
      if (input) {
        [userId, password, fullName] = input.split(",");
      }

      const res = await fetch("http://localhost:5000/api/KYC-NEW-USR-LOGIN", {
        method: "POST",
        // body: data,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          password,
          fullName,
          userType: "checker"
        }),
      });

      const result = await res.json();

      console.log("New Checker Added Successfully", result);
      window.location.reload();

    } catch (err) {
      console.log("Error fetching data:", err);
    }
  };



  const handleRemoveChecker = async (id) => {
    try {
      const res = await fetch("http://localhost:5000/api/RemoveChecker", {
        method: "POST",
        // body: data,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          Task: "remove Checker",
          id: id
        }),
      });

      const result = await res.json();

      console.log("New Checker Added Successfully", result);
      window.location.reload();

     } catch (err) {
      console.log("Error fetching data:", err);
    }

  };



  const handleApprove = async (id) => {
    try {
      const res = await fetch("http://localhost:5000/api/ChangeStatus", {
        method: "POST",
        // body: data,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: "Approved",
          id: id,
          notification: "Your KYC is Approved by the Admin"
        }),
      });

      const result = await res.json();

      console.log("Status Updated Successfully", result);
      window.location.reload();

    } catch (err) {
      console.log("Error fetching data:", err);
    }
  };

  const handleReject = async (id) => {
    try {
      const res = await fetch("http://localhost:5000/api/ChangeStatus", {
        method: "POST",
        // body: data,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: "Rejected",
          id: id,
          notification: "Your KYC is Rejected by the Admin"
        }),
      });

      const result = await res.json();

      console.log("Status Updated Successfully", result);
      window.location.reload();

    } catch (err) {
      console.log("Error fetching data:", err);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Admin Dashboard</h2>

      {/* Top Stats */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-6">
        <div className="bg-white shadow rounded p-4 text-center">
          <p className="text-lg font-semibold">{stats.totalUsers}</p>
          <p className="text-gray-600">Total Users</p>
        </div>
        <div className="bg-white shadow rounded p-4 text-center">
          <p className="text-lg font-semibold">{stats.totalCheckers}</p>
          <p className="text-gray-600">Checkers</p>
        </div>
        <div className="bg-white shadow rounded p-4 text-center">
          <p className="text-lg font-semibold">{stats.totalApplications}</p>
          <p className="text-gray-600">Applications</p>
        </div>
        <div className="bg-yellow-100 shadow rounded p-4 text-center">
          <p className="text-lg font-semibold">{stats.pending}</p>
          <p className="text-gray-700">Pending</p>
        </div>
        <div className="bg-green-100 shadow rounded p-4 text-center">
          <p className="text-lg font-semibold">{stats.approved}</p>
          <p className="text-gray-700">Approved</p>
        </div>
        <div className="bg-red-100 shadow rounded p-4 text-center">
          <p className="text-lg font-semibold">{stats.rejected}</p>
          <p className="text-gray-700">Rejected</p>
        </div>
      </div>

      {/* Manage Checkers */}
      <div className="bg-white shadow rounded p-4 mb-6">
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-semibold">Manage Checkers</h3>
          <button
            onClick={handleAddChecker}
            className="px-3 py-1 bg-blue-500 text-white rounded"
          >
            + Add Checker
          </button>
        </div>
        <table className="w-full border-collapse border text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2 text-left">ID</th>
              <th className="border p-2 text-left">Name</th>
              {/* <th className="border p-2 text-left">Role</th> */}
              <th className="border p-2 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {(checkers.length === 0)?<tr><td colSpan="5" className="text-center p-2">No User Found</td></tr> : checkers.map((checker) => (
              <tr key={checker.id}>
                <td className="border p-2">{checker.id}</td>
                <td className="border p-2">{checker.fullName}</td>
                {/* <td className="border p-2">{checker.role}</td> */}
                <td className="border p-2 text-center">
                  {/* <button className="px-2 py-1 bg-green-500 text-white rounded mr-1">
                    Edit
                  </button> */}
                  <button onClick={() => handleRemoveChecker(checker.id)} className="px-2 py-1 bg-red-500 text-white rounded">
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Application Oversight */}
      <div className="bg-white shadow rounded p-4 mb-6">
        <h3 className="font-semibold mb-3">All Applications</h3>
        <table className="w-full border-collapse border text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2 text-left">App ID</th>
              <th className="border p-2 text-left">Client</th>
              <th className="border p-2 text-left">Status</th>
              <th className="border p-2 text-center">Final Decision</th>
            </tr>
          </thead>
          <tbody>
            {(applications.length === 0)?<tr><td colSpan="5" className="text-center p-2">No User Found</td></tr>: applications.map((app) => (
              <tr key={app.id}>
                <td className="border p-2">{app.id}</td>
                <td className="border p-2">{app.fullName}</td>
                <td className="border p-2">{app.CurrentStatus}</td>
                <td className="border p-2 text-center">
                  <button onClick={()=>handleApprove(app.id)} className="px-2 py-1 bg-green-600 text-white rounded mr-1">
                    Approve
                  </button>
                  <button onClick={()=>handleReject(app.id)} className="px-2 py-1 bg-red-600 text-white rounded">
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* System Notifications */}
      <div className="bg-white shadow rounded p-4">
        <h3 className="font-semibold mb-2">System Notifications</h3>
        <ul className="list-disc pl-5 text-sm">
          <li>Checker Two assigned limited access.</li>
          <li>Application APP-102 waiting for Admin final approval.</li>
          <li>3 new client signups today.</li>
        </ul>
      </div>
    </div>
  );
};

export default AdminDashboard;
