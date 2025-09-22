// import { useAuth } from "../context/UseAuth";
import { useState } from "react";

export default function FormSection2({ formValues, setFormValues, onSubmit, onBack }) {

  // const { user } = useAuth();
  // console.log(user);

  const [errors, setErrors] = useState({});



  // Validation helpers
  const isValidAadhaar = (aadhaar) => /^\d{12}$/.test(aadhaar);
  const isValidPAN = (pan) => /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan);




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
    if (name === "aadhaar" && !isValidAadhaar(fieldValue)) {
      errorMsg = "Aadhaar must be a 12-digit number.";
    }
    if (name === "pan" && !isValidPAN(fieldValue)) {
      errorMsg = "PAN must be in format: ABCDE1234F.";
    }

    setErrors({
      ...errors,
      [name]: errorMsg,
    });
  };




  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(); // ✅ tell parent to go next step
  };

  const handleBack = (e) => {
    e.preventDefault();
    onBack(); // ✅ tell parent to go back step
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg max-w-lg">
      <h2 className="text-2xl font-bold mb-6 text-center">Identity Details</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Aadhaar Number */}
        <label htmlFor="aadhaar">Please Enter Your Aadhaar Number :</label>
        <input
          type="text"
          name="aadhaar"
          placeholder="Aadhaar Number"
          value={formValues.aadhaar || ""}
          onChange={handleChange}
          className="w-full p-2 border rounded-lg"
          required
        />
        {errors.aadhaar && (
          <p className="text-red-500 text-sm">{errors.aadhaar}</p>
        )}

        {/* PAN Number */}
        <label htmlFor="pan">Please Enter Your PAN Number :</label>
        <input
          type="text"
          name="pan"
          placeholder="PAN Number"
          value={formValues.pan || ""}
          onChange={handleChange}
          className="w-full p-2 border rounded-lg"
          required
        />
        {errors.pan && <p className="text-red-500 text-sm">{errors.pan}</p>}

        <div className="w-full flex relative h-7">
          <button
            type="button"
            onClick={handleBack}
            className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition p-6 absolute left-0"
          >
            Back
          </button>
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
