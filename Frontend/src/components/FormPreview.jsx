import { useState } from "react";
import { useAuth } from "../context/UseAuth";

export default function Preview({ formValues, onBack }) {
  const { user } = useAuth();
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const id = user.id;
  console.log(id);

  const handleFinalSubmit = async () => {
    if (!agree) {
      alert("Please confirm your details before submitting.");
      return;
    }

    setLoading(true);

    try {
      const finalData = new FormData();

      // Append text fields
      finalData.append("fullName", formValues.fullName); // console.log(formValues.fullName);
      finalData.append("contact", formValues.contact); // console.log(formValues.contact);
      finalData.append("whatsapp", formValues.whatsapp); // console.log(formValues.whatsapp);
      finalData.append("email", formValues.email); // console.log(formValues.email);
      finalData.append("aadhaar", formValues.aadhaar); // console.log(formValues.aadhaar);
      finalData.append("pan", formValues.pan); // console.log(formValues.pan);

      // Append uploaded docs/images
      if (formValues.aadhaarPdf) finalData.append("aadhaarPdf", formValues.aadhaarPdf);
      if (formValues.panPdf) finalData.append("panPdf", formValues.panPdf);
      if (formValues.image1) finalData.append("image1", formValues.image1);
      if (formValues.image2) finalData.append("image2", formValues.image2);

      console.log(formValues);
      // console.log(finalData);
      // console.log([...finalData.entries()]);


      // Post to backend
      const res = await fetch(`http://localhost:5000/api/KYC-NEW-USR?id=${id}`, {
        method: "POST",
        // headers: {
        //   "Content-Type": "application/json",  // JSON
        // },
        body: finalData,
      });

      const result = await res.json();
      console.log("Final Submit Result:", result);

      alert("Form submitted successfully!");
    } catch (err) {
      console.error("Error submitting final form:", err);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">Preview Your Details</h2>

      {/* Basic Info */}
      <div className="mb-6">
        <p><strong>Full Name:</strong> {formValues.fullName}</p>
        <p><strong>Contact:</strong> {formValues.contact}</p>
        <p><strong>WhatsApp:</strong> {formValues.whatsapp}</p>
        <p><strong>Email:</strong> {formValues.email}</p>
        <p><strong>Aadhaar:</strong> {formValues.aadhaar}</p>
        <p><strong>PAN:</strong> {formValues.pan}</p>
      </div>

      {/* Uploaded Docs */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {formValues.aadhaarPdf && (
          <div>
            <strong>Aadhaar:</strong>
            {formValues.aadhaarPdf.type?.startsWith("image/") ? (
              <img
                src={URL.createObjectURL(formValues.aadhaarPdf)}
                alt="Aadhaar"
                className="w-32 h-32 object-cover rounded border mt-2"
              />
            ) : (
              <p className="text-sm mt-2">{formValues.aadhaarPdf.name}</p>
            )}
          </div>
        )}

        {formValues.panPdf && (
          <div>
            <strong>PAN:</strong>
            {formValues.panPdf.type?.startsWith("image/") ? (
              <img
                src={URL.createObjectURL(formValues.panPdf)}
                alt="PAN"
                className="w-32 h-32 object-cover rounded border mt-2"
              />
            ) : (
              <p className="text-sm mt-2">{formValues.panPdf.name}</p>
            )}
          </div>
        )}

        {formValues.image1 && (
          <div>
            <strong>Image 1:</strong>
            <img
              src={URL.createObjectURL(formValues.image1)}
              alt="Image1"
              className="w-32 h-32 object-cover rounded border mt-2"
            />
          </div>
        )}

        {formValues.image2 && (
          <div>
            <strong>Image 2:</strong>
            <img
              src={URL.createObjectURL(formValues.image2)}
              alt="Image2"
              className="w-32 h-32 object-cover rounded border mt-2"
            />
          </div>
        )}
      </div>

      {/* Confirmation */}
      <div className="mb-6">
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
          />
          <span>I confirm the above details are correct.</span>
        </label>
      </div>

      {/* Buttons */}
      <div className="flex justify-between">
        <button
          type="button"
          onClick={onBack}
          className="bg-gray-400 text-white py-2 px-4 rounded hover:bg-gray-500 transition"
        >
          Back
        </button>
        <button
          type="button"
          onClick={handleFinalSubmit}
          disabled={!agree || loading}
          className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? "Submitting..." : "Submit"}
        </button>
      </div>
    </div>
  );
}
