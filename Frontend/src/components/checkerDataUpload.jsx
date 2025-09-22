import React, { useState } from "react";

export default function FileUpload() {
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  // const [users, setUsers] = useState([]);
  const [validUsers, setValidUsers] = useState([]);
  const [invalidUsers, setInvalidUsers] = useState([]);


  // const dataformat= (datetime)=>{
  //   const formatted = new Date(datetime).toLocaleDateString("en-GB"); 
  //   return formatted;
  // }




  const allowedTypes = [
    "text/csv",
    "text/plain",
    "application/vnd.ms-excel", // .xls
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", // .xlsx
  ];

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    if (selectedFile && allowedTypes.includes(selectedFile.type)) {
      setFile(selectedFile);
      setError("");
    } else {
      setError("Please upload a valid CSV, TXT, XLS, or XLSX file");
      setFile(null);
    }
  };

  const handleSubmitValidData = async (rowsArray) => {
    const rowsArray1 = rowsArray.map(u => [u.id, u.fullName, u.contact, u.whatsapp, u.email, u.aadhaar, u.pan]);
  try {
    const res = await fetch("http://localhost:5000/api/upload-user-data-to-database", {
      method: "POST",
      headers: {
        "Content-Type": "application/json", // tell backend it's JSON
      },
      body: JSON.stringify({ rows: rowsArray1 }), // wrap in an object
    });

    if (!res.ok) throw new Error("Upload failed");
    setValidUsers([]);
    setInvalidUsers([]);
    const data = await res.json();
    alert("Data uploaded successfully!");
    console.log("Server response:", data);
  } catch (err) {
    console.error("Error uploading data:", err);
    setError("Upload failed. Please try again.");
  }
};


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError("No file selected");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("http://localhost:5000/api/upload-user-data", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();


      // const usersFromBackend = data.users.map((u) => ({
      //   id: u[0],
      //   fullName: u[1],
      //   contact: u[2],
      //   whatsapp: u[3],
      //   email: u[4],
      //   aadhaar: u[5],
      //   pan: u[6],
      //   // currentStatus: u[6],
      // }));

      // setUsers(usersFromBackend);

      const validUsersFromBackend = data.validUsers.map((u) => ({
        id: u[0],
        fullName: u[1],
        contact: u[2],
        whatsapp: u[3],
        email: u[4],
        aadhaar: u[5],
        pan: u[6],
        // currentStatus: u[6],
      }));

      setValidUsers(validUsersFromBackend);

      const invalidUsersFromBackend = data.invalidUsers.map((u) => ({
        id: u[0],
        fullName: u[1],
        contact: u[2],
        whatsapp: u[3],
        email: u[4],
        aadhaar: u[5],
        pan: u[6],
        // currentStatus: u[6],
      }));

      setInvalidUsers(invalidUsersFromBackend);




      // setUsers(data.users);
      // console.log(users);
      // console.log(data.users);
      // alert("File uploaded successfully!");
      console.log("Server response:", data);
    } catch (err) {
      console.error("Error uploading file:", err);
      setError("Upload failed. Please try again.");
    }
  };

  return (
    <div className="p-5 m-5 relative">


      <div className="max-w-md mx-auto p-6 bg-white shadow rounded-lg">
        <h2 className="text-xl font-bold mb-4">Upload User Data</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="file"
            accept=".csv,.txt,.xls,.xlsx"
            onChange={handleFileChange}
            className="mb-4 block w-full border rounded p-2"
          />

          {file && (
            <div className="mb-4 text-sm text-gray-600">
              <p><strong>File:</strong> {file.name}</p>
              <p><strong>Size:</strong> {(file.size / 1024).toFixed(2)} KB</p>
              <p><strong>Type:</strong> {file.type}</p>
            </div>
          )}

          {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Upload
          </button>
        </form>
      </div>
      <div className="bg-white shadow rounded p-4">
        <h3 className="font-semibold mb-3">Right Data : </h3>
        <table className="w-full border-collapse border text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2 text-left">Application ID</th>
              <th className="border p-2 text-left">Client Name</th>
              <th className="border p-2 text-left">Contact</th>
              <th className="border p-2 text-left">Whatsapp</th>
              <th className="border p-2 text-left">Email</th>
              <th className="border p-2 text-left">Aadhaar</th>
              <th className="border p-2 text-left">Pan</th>
              {/* <th className="border p-2 text-left">Submitted On</th> */}
              {/* <th className="border p-2 text-left">Status</th> */}
            </tr>
          </thead>
          <tbody>
            {(validUsers.length === 0) ? <tr><td colSpan="7" className="text-center p-2">No User Found</td></tr> : validUsers.map((app) => (
              <tr key={app.id}>
                <td className="border p-2">{app.id}</td>
                <td className="border p-2">{app.fullName}</td>
                <td className="border p-2">{app.contact}</td>
                <td className="border p-2">{app.whatsapp}</td>
                <td className="border p-2">{app.email}</td>
                <td className="border p-2">{app.aadhaar}</td>
                <td className="border p-2">{app.pan}</td>
                {/* <td className="border p-2">{dataformat(app?.createdAt)}</td> */}
                {/* <td className="border p-2">{app.CurrentStatus? app.CurrentStatus : "pending"}</td> */}
              </tr>
            ))}
          </tbody>
        </table>
        <button
      onClick={() => handleSubmitValidData(validUsers)}
      className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 absolute right-6 m-2.5"
    >
      Submit Valid Users
    </button>
      </div>



      <div className="bg-white shadow rounded p-4">
        <h3 className="font-semibold mb-3">Wrong Data : </h3>
        <table className="w-full border-collapse border text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2 text-left">Application ID</th>
              <th className="border p-2 text-left">Client Name</th>
              <th className="border p-2 text-left">Contact</th>
              <th className="border p-2 text-left">Whatsapp</th>
              <th className="border p-2 text-left">Email</th>
              <th className="border p-2 text-left">Aadhaar</th>
              <th className="border p-2 text-left">Pan</th>
              {/* <th className="border p-2 text-left">Submitted On</th> */}
              {/* <th className="border p-2 text-left">Status</th> */}
            </tr>
          </thead>
          <tbody>
            {(invalidUsers.length === 0) ? <tr><td colSpan="7" className="text-center p-2">No User Found</td></tr> : invalidUsers.map((app) => (
              <tr key={app.id}>
                <td className="border p-2">{app.id}</td>
                <td className="border p-2">{app.fullName}</td>
                <td className="border p-2">{app.contact}</td>
                <td className="border p-2">{app.whatsapp}</td>
                <td className="border p-2">{app.email}</td>
                <td className="border p-2">{app.aadhaar}</td>
                <td className="border p-2">{app.pan}</td>
                {/* <td className="border p-2">{dataformat(app?.createdAt)}</td> */}
                {/* <td className="border p-2">{app.CurrentStatus? app.CurrentStatus : "pending"}</td> */}
              </tr>
            ))}
          </tbody>
        </table>
      </div>



    </div>
  );
}
