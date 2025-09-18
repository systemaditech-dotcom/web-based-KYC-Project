// import { useAuth } from "../context/UseAuth";

export default function FormSection2({ formValues, setFormValues, onSubmit, onBack }) {
  
  // const { user } = useAuth();
  // console.log(user);


  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormValues({
      ...formValues,
      [name]: files ? files[0] : value,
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
