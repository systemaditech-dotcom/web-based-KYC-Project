// import { useAuth } from "../context/UseAuth";

export default function FormSection4({ formValues, setFormValues, onSubmit, onBack }) {
  // const { user } = useAuth();

  const handleChange = (e) => {
    const { name, files } = e.target;
    if (files && files[0]) {
      setFormValues((prev) => ({
        ...prev,
        [name]: files[0],
        [`${name}Preview`]: URL.createObjectURL(files[0]), // ✅ store preview URL
      }));
    }
  };

  const uploadKYC = async (values) => {
    try {
      const kycData = new FormData();
      if (values.image1) kycData.append("image1", values.image1);
      if (values.image2) kycData.append("image2", values.image2);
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
      console.error("Error uploading KYC images:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    onSubmit(); // ✅ parent already has latest values
    await uploadKYC(formValues);
  };

  const handleBack = async (e) => {
    e.preventDefault();
    onBack(); // ✅ parent already has latest values
    await uploadKYC(formValues);
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg max-w-lg">
      <h2 className="text-2xl font-bold mb-6 text-center">Upload Face Images</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Image Upload 1 */}
        <label htmlFor="image1">Please Upload Your Image 1:</label>
        {formValues.image1Preview && (
          <div className="mb-2">
            <img
              src={formValues.image1Preview}
              alt="Preview 1"
              className="w-32 h-32 object-cover rounded-lg border"
            />
          </div>
        )}
        <input
          type="file"
          name="image1"
          accept="image/*"
          onChange={handleChange}
          className="w-full p-2 border rounded-lg"
          required={!formValues.image1}
        />

        {/* Image Upload 2 */}
        <label htmlFor="image2">Please Upload Your Image 2:</label>
        {formValues.image2Preview && (
          <div className="mb-2">
            <img
              src={formValues.image2Preview}
              alt="Preview 2"
              className="w-32 h-32 object-cover rounded-lg border"
            />
          </div>
        )}
        <input
          type="file"
          name="image2"
          accept="image/*"
          onChange={handleChange}
          className="w-full p-2 border rounded-lg"
          required={!formValues.image2}
        />

        {/* Navigation Buttons */}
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
