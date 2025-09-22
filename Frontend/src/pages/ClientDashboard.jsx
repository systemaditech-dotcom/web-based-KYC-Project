import React from "react";
import { useEffect, useState } from "react";
import { useAuth } from '../context/UseAuth';
import { getUserDatail } from '../utils/auth';



const ClientDashboard = () => {
  const { user } = useAuth();

  const [datail, setDatail] = useState(null);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    if (user?.id) {
      setUserId(user?.id);
    }
  }, [user]);

  // const [userFile, setUserFile] = useState(null);

  useEffect(() => {
    if (!userId) return; // wait until user is available

    const fetchData = async () => {
      try {
        const detail = await getUserDatail(userId);
        // console.log(detail);
        if (!detail || detail.length === 0) {
          setDatail([]); // prevent null forever
        } else {
          setDatail(detail);
        }
      } catch (err) {
        console.error("Error fetching:", err);
        setDatail([]);
      }
    };

    fetchData();
  }, [userId]); // ✅ runs again whenever user.id changes


  // useEffect(() => {
  //   if (!userId) return; // wait until user is available

  //   const fetchData = async () => {
  //     try {
  //       const res = await fetch(`http://localhost:5000/api/userFiles?id=${userId}`);
  //       const userFilesdoc = await res.json();

  //       // setUserFile(userFilesdoc);
  //       console.log(userFilesdoc);
  //     } catch (err) {
  //       console.error("Error fetching:", err);
  //     }
  //   };

  //   fetchData();
  // }, [userId]);


  // console.log(datail[0].id);

  if (!datail) {
    return <p>Loading user details...</p>; // or a spinner component
  }

  let notificationArr = [];
  notificationArr.push(datail?.[0]?.notification);
  // notificationArr.push("Notifications");

  // console.log(datail?.[0]);


  let datetime = datail?.[0]?.createdAt;
  // const dateOnly = new Date(datetime).toISOString().split("T")[0];
  // console.log(dateOnly);
  const formatted = new Date(datetime).toLocaleDateString("en-GB");
  // console.log(formatted);

  const userDetail = {
    fullName: user.fullName,
    email: datail?.[0]?.email || "No email Found",
    aadhaar: datail?.[0]?.aadhaar || "No aadhaar Found",
    kycStatus: datail?.[0]?.CurrentStatus || "KYC Process not Strated yet",
    lastSubmitted: formatted || "document not upload",
    notifications: (notificationArr != '') ? notificationArr : ["no notification found"],
    // uploadedDocs: ["no file found"],
  };
  //  datail?.[0]?.CurrentStatus ||
  // (userFile != '')? userFile :



  // useEffect(() => {
  //   fetch("http://localhost:5000/api/users-mysql-single")
  //     .then((res) => res.json())
  //     .then((data) => console.log("MySQL Users:", data));

  //   fetch("http://localhost:5000/api/users-mongo-single")
  //     .then((res) => res.json())
  //     .then((data) => console.log("MongoDB Users:", data));
  // }, []);


  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Client Dashboard</h2>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* KYC Progress */}
        <div className="bg-white shadow rounded p-4">
          <h3 className="font-semibold mb-2">KYC Progress</h3>
          <div className="flex items-center space-x-2 text-sm">
            <span className={"px-2 py-1 rounded " + ((!datail?.[0]?.CurrentStatus) ? "bg-green-200 text-green-800" : "")}>Not Applied</span>
            <span>➡</span>
            <span className={"px-2 py-1 rounded " + ((datail?.[0]?.CurrentStatus === 'Pending') ? "bg-green-200 text-green-800" : "")}>Submitted</span>
            <span>➡</span>
            <span className={"px-2 py-1 rounded " + ((datail?.[0]?.CurrentStatus === 'Verified') ? "bg-green-200 text-green-800" : "")}>Verified</span>
            <span>➡</span>
            <span className={"px-2 py-1 rounded " + ((datail?.[0]?.CurrentStatus === 'Approved') ? "bg-green-200 text-green-800" : "")}>Approved</span>
            {/* <span>➡</span>
            <span className={"px-2 py-1 rounded " + (datail?.[0]?.CurrentStatus === 'Completed')? "bg-green-200 text-green-800":""}>Approved</span> */}
          </div>
        </div>

        {/* Latest Submission */}
        <div className="bg-white shadow rounded p-4">
          <h3 className="font-semibold mb-2">Latest Submission</h3>
          <p><span className="font-medium">Date:</span> {userDetail.lastSubmitted}</p>
          <p><span className="font-medium">Status:</span> {userDetail.kycStatus}</p>
        </div>

        {/* Notifications */}
        <div className="bg-white shadow rounded p-4">
          <h3 className="font-semibold mb-2">Notifications</h3>
          {userDetail.notifications.length === 0 ? (
            <p>No new notifications</p>
          ) : (
            <ul className="list-disc pl-4 space-y-1 text-sm">
              {userDetail.notifications.map((note, i) => (
                <li key={i}>{note}</li>
              ))}
            </ul>
          )}
        </div>

        {/* Profile Overview */}
        <div className="bg-white shadow rounded p-4 col-span-1 md:col-span-3">
          <h3 className="font-semibold mb-2">Profile Overview</h3>
          <p><span className="font-medium">Name:</span> {userDetail.fullName}</p>
          <p><span className="font-medium">Email:</span> {userDetail.email}</p>
          <p><span className="font-medium">Aadhaar:</span> {userDetail.aadhaar}</p>
        </div>

        {/* Documents Summary */}
        {/* <div className="bg-white shadow rounded p-4">
          <h3 className="font-semibold mb-2">Uploaded Documents</h3>
          {userDetail.uploadedDocs.length === 0 ? (
            <p>No documents uploaded</p>
          ) : (
            <ul className="list-disc pl-4 space-y-1 text-sm">
              {userDetail.uploadedDocs.map((doc, i) => (
                <li key={i}>{doc}</li>
              ))}
            </ul>
          )}
        </div> */}

        {/* Support */}
        <div className="bg-white shadow rounded p-4">
          <h3 className="font-semibold mb-2">Need Help?</h3>
          <p className="text-sm">If you face issues with your application, contact support:</p>
          <p className="mt-2 text-blue-600 underline cursor-pointer">
            support@kycportal.com
          </p>
        </div>

      </div>
    </div>
  );
};

export default ClientDashboard;
