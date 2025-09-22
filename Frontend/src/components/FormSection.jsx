// import { useAuth } from "../context/UseAuth";
import { useState } from "react";

export default function FormSection({ formValues, setFormValues, onSubmit }) {

  // const { user } = useAuth();
  // console.log(user);

  const [errors, setErrors] = useState({});



  // Validation helpers
  const isValidName = (name) => /^[a-zA-Z\s]{2,100}$/.test(name);
  const isValidPhone = (phone) => /^[6-9]\d{9}$/.test(phone);
  // const isValidEmail = (email) =>
  //   /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);

const isValidEmail = (email) =>
  /^[a-zA-Z0-9._%+-]{5,}@[a-zA-Z0-9.-]{5,}\.[a-zA-Z]{2,}$/.test(email);




  // const handleChange = (e) => {
  //   const { name, value, files } = e.target;
  //   setFormValues({
  //     ...formValues,
  //     [name]: files ? files[0] : value,
  //   });
  // };




  const handleChange = (e) => {
    const { name, value, files } = e.target;
    const fieldValue = files ? files[0] : value;

    setFormValues({
      ...formValues,
      [name]: fieldValue,
    });

    let errorMsg = "";
    if (name === "fullName" && !isValidName(fieldValue)) {
      errorMsg = "Name must be 2–100 letters only.";
    }
    if (name === "contact" && !isValidPhone(fieldValue)) {
      errorMsg = "Enter a valid 10-digit contact number.";
    }
    if (name === "whatsapp" && fieldValue && !isValidPhone(fieldValue)) {
      errorMsg = "Enter a valid 10-digit WhatsApp number.";
    }
    if (name === "email" && !isValidEmail(fieldValue)) {
      errorMsg = "Enter a valid email address.";
    }


    setErrors({
      ...errors,
      [name]: errorMsg,
    });
  };





  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🔹 Save to parent and move to next step
    onSubmit();


    // try {
    //   // Example: sending minimal data (you can extend later)
    //   const kycData = new FormData();
    //   kycData.append("fullName", formValues.fullName);
    //   kycData.append("contact", formValues.contact);
    //   kycData.append("whatsapp", formValues.whatsapp);
    //   kycData.append("email", formValues.email);

    //   const id = user?.id;
    //   if (id) {
    //     const kycRes = await fetch(
    //       `http://localhost:5000/api/KYC-NEW-USR?id=${id}`,
    //       {
    //         method: "POST",
    //         body: kycData,
    //       }
    //     );

    //     const kycResult = await kycRes.json();
    //     console.log("KYC Upload Result:", kycResult);
    //   }
    // } catch (err) {
    //   console.error("Error uploading data:", err);
    // }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg max-w-lg">
      <h2 className="text-2xl font-bold mb-6 text-center">Personal Details</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name */}
        <label htmlFor="fullName">Please Enter Your Full Name :</label>
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formValues.fullName}
          onChange={handleChange}
          className={`w-full p-2 border rounded-lg ${errors.fullName ? "border-red-500" : "border-gray-300"
            }`}
          required
        />
        {errors.fullName && (
          <p className="text-red-500 text-sm">{errors.fullName}</p>
        )}

        {/* Contact Number */}
        <label htmlFor="contact">Please Enter Your Contact Number :</label>
        <input
          type="tel"
          name="contact"
          placeholder="Contact Number"
          value={formValues.contact}
          onChange={handleChange}
          className={`w-full p-2 border rounded-lg ${errors.contact ? "border-red-500" : "border-gray-300"
            }`}
          required
        />
        {errors.contact && (
          <p className="text-red-500 text-sm">{errors.contact}</p>
        )}

        {/* WhatsApp Number */}
        <label htmlFor="whatsapp">Please Enter Your Whatsapp Number :</label>
        <input
          type="tel"
          name="whatsapp"
          placeholder="WhatsApp Number"
          value={formValues.whatsapp}
          onChange={handleChange}
          className={`w-full p-2 border rounded-lg ${errors.whatsapp ? "border-red-500" : "border-gray-300"
            }`}
        />
        {errors.whatsapp && (
          <p className="text-red-500 text-sm">{errors.whatsapp}</p>
        )}

        {/* Email */}
        <label htmlFor="email">Please Enter Your Email :</label>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formValues.email}
          onChange={handleChange}
          className={`w-full p-2 border rounded-lg ${errors.email ? "border-red-500" : "border-gray-300"
            }`}
          required
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email}</p>
        )}

        <div className="w-full flex relative h-7">
          <button
            type="submit"
            className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition p-6 absolute right-0"
          >
            Next
          </button>
        </div>
      </form>
    </div>
  );
}
