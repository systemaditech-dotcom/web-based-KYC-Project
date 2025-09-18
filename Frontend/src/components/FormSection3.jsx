// import { useAuth } from "../context/UseAuth";

export default function FormSection3({ formValues, setFormValues, onSubmit, onBack }) {
  // const { user } = useAuth();

  const handleChange = (e) => {
    const { name, files } = e.target;
    if (files && files[0]) {
      const file = files[0];
      const previewUrl = file.type.startsWith("image/")
        ? URL.createObjectURL(file) // ✅ show image preview
        : file.name; // ✅ just show filename for PDF

      setFormValues((prev) => ({
        ...prev,
        [name]: file,
        [`${name}Preview`]: previewUrl,
        [`${name}Type`]: file.type, // save type so we know if it's image/pdf
      }));
    }
  };

  const uploadKYC = async (values) => {
    try {
      const kycData = new FormData();
      if (values.aadhaarPdf) kycData.append("aadhaarPdf", values.aadhaarPdf);
      if (values.panPdf) kycData.append("panPdf", values.panPdf);
      kycData.append("CurrentStatus", "Pending");
      kycData.append("notification", "");

      // const id = user.id;
      // console.log(id);


      // const kycRes = await fetch(
      //   `http://localhost:5000/api/KYC-NEW-USR?id=${id}`,
      //   {
      //     method: "POST",
      //     body: kycData,
      //   }
      // );

      // const kycResult = await kycRes.json();
      // console.log("KYC Upload Result:", kycResult);
    } catch (err) {
      console.error("Error uploading KYC documents:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    onSubmit();
    await uploadKYC(formValues);
  };

  const handleBack = async (e) => {
    e.preventDefault();
    onBack();
    await uploadKYC(formValues);
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg max-w-lg">
      <h2 className="text-2xl font-bold mb-6 text-center">Upload Documents</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Aadhaar Upload */}
        <label htmlFor="aadhaarPdf">Please Upload Aadhaar Card (PDF/Image):</label>
        {formValues.aadhaarPdfPreview && (
          <div className="mb-2">
            {formValues.aadhaarPdfType?.startsWith("image/") ? (
              <img
                src={formValues.aadhaarPdfPreview}
                alt="Aadhaar Preview"
                className="w-32 h-32 object-cover rounded border"
              />
            ) : (
              <p className="text-sm text-green-600">
                Uploaded: {formValues.aadhaarPdfPreview}
              </p>
            )}
          </div>
        )}
        <input
          type="file"
          name="aadhaarPdf"
          accept="application/pdf,image/*"
          onChange={handleChange}
          className="w-full p-2 border rounded-lg"
          required={!formValues.aadhaarPdf}
        />

        {/* PAN Upload */}
        <label htmlFor="panPdf">Please Upload PAN Card (PDF/Image):</label>
        {formValues.panPdfPreview && (
          <div className="mb-2">
            {formValues.panPdfType?.startsWith("image/") ? (
              <img
                src={formValues.panPdfPreview}
                alt="PAN Preview"
                className="w-32 h-32 object-cover rounded border"
              />
            ) : (
              <p className="text-sm text-green-600">
                Uploaded: {formValues.panPdfPreview}
              </p>
            )}
          </div>
        )}
        <input
          type="file"
          name="panPdf"
          accept="application/pdf,image/*"
          onChange={handleChange}
          className="w-full p-2 border rounded-lg"
          required={!formValues.panPdf}
        />

        {/* Buttons */}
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
