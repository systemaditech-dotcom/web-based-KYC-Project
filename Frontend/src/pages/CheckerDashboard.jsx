import React from "react";
import { useEffect, useState } from "react";


const CheckerDashboard = () => {
  const [datail, setDatail] = useState(null);
  const [userInfo, setUserInfo] = useState(null);

  const fetchUserCounts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/usr-count");
      const data = await res.json();
      // console.log("User counts:", data);
      setDatail(data);
    } catch (err) {
      console.error("Error fetching user counts:", err);
    }
  };

  const fetchUserInfo = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/getUserInfoChecker");
      const data = await res.json();
      // console.log("User data:", data);
      setUserInfo(data);
    } catch (err) {
      console.error("Error featching user counts:", err);
    }
  }

  useEffect(() => {
    fetchUserCounts();
    fetchUserInfo();
  }, []);

  const totalUsers = (datail?.checkers ?? 0) + (datail?.clients ?? 0);

  const applications = userInfo ? userInfo : [];
  // console.log(applications);

  // let datetime = datail?.[0]?.createdAt;
  // const formatted = new Date(datetime).toLocaleDateString("en-GB"); 
  const dataformat= (datetime)=>{
    const formatted = new Date(datetime).toLocaleDateString("en-GB"); 
    return formatted;
  }

  const stats = {
    total: totalUsers,
    pending: datail?.pending ?? 0,
    approved: datail?.approved ?? 0,
    rejected: datail?.rejected ?? 0,
    resubmission: datail?.rejected ?? 0,
  };

  const handleVerify = async (id) => {
    try {
      const res = await fetch("http://localhost:5000/api/ChangeStatus", {
        method: "POST",
        // body: data,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: "Verified",
          id: id,
          notification: "Your KYC is Verified by the Checker"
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
          notification: "Your KYC is Rejected by the Checker"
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
      <h2 className="text-2xl font-bold mb-6">Checker Dashboard</h2>

      {/* Top Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <div className="bg-white shadow rounded p-4 text-center">
          <p className="text-lg font-semibold">{stats.total}</p>
          <p className="text-gray-600">Total Applications</p>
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
        <div className="bg-blue-100 shadow rounded p-4 text-center">
          <p className="text-lg font-semibold">{stats.resubmission}</p>
          <p className="text-gray-700">Resubmission</p>
        </div>
      </div>

      {/* Application Table */}
      <div className="bg-white shadow rounded p-4">
        <h3 className="font-semibold mb-3">Applications Assigned to You</h3>
        <table className="w-full border-collapse border text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2 text-left">Application ID</th>
              <th className="border p-2 text-left">Client Name</th>
              <th className="border p-2 text-left">Submitted On</th>
              <th className="border p-2 text-left">Status</th>
              <th className="border p-2 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {(applications.length === 0)?<tr><td colSpan="5" className="text-center p-2">No User Found</td></tr> : applications.map((app) => (
              <tr key={app.id}>
                <td className="border p-2">{app.id}</td>
                <td className="border p-2">{app.fullName}</td>
                <td className="border p-2">{dataformat(app?.createdAt)}</td>
                <td className="border p-2">{app.CurrentStatus}</td>
                <td className="border p-2 text-center">
                  <button onClick={()=>handleVerify(app.id)} className="px-2 py-1 bg-green-500 text-white rounded mr-1">
                    Verify
                  </button>
                  <button onClick={()=>handleReject(app.id)} className="px-2 py-1 bg-red-500 text-white rounded mr-1">
                    Reject
                  </button>
                  {/* <button className="px-2 py-1 bg-yellow-500 text-white rounded">
                    Resubmit
                  </button> */}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Notifications */}
      <div className="bg-white shadow rounded p-4 mt-6">
        <h3 className="font-semibold mb-2">Notifications</h3>
        <ul className="list-disc pl-5 text-sm">
          <li>New application assigned: APP-001</li>
          <li>Client Alice Smith resubmitted documents</li>
        </ul>
      </div>
    </div>
  );
};

export default CheckerDashboard;
