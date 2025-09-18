import { useState } from "react";
import FormSection from "./FormSection";
import FaceRecognition from "./FaceRecognition";
import FormSection2 from "./FormSection2";
import FormSection3 from "./FormSection3";
import FormSection4 from "./FormSection4";
import FormPreview from "./FormPreview";
// import { useEffect } from "react";

const KycForm = () => {
  const [step, setStep] = useState(1);

  // ✅ single object for all values (persists across steps)
  const [formValues, setFormValues] = useState({
    fullName: "",
    contact: "",
    whatsapp: "",
    email: "",
    aadhaar: "",
    pan: "",

    // file objects
    aadhaarPdf: null,
    panPdf: null,
    image1: null,
    image2: null,

    // preview helpers (filename or URL)
    aadhaarPdfPreview: "",
    panPdfPreview: "",
    image1Preview: "",
    image2Preview: "",
  });

  // useEffect(()=>{
  //   console.log(formValues);
  // },[formValues]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      {step === 1 && (
        <FormSection
          formValues={formValues}
          setFormValues={setFormValues}
          onSubmit={() => setStep(2)}
        />
      )}
      {step === 2 && (
        <FormSection2
          formValues={formValues}
          setFormValues={setFormValues}
          onSubmit={() => setStep(3)}
          onBack={() => setStep(1)}
        />
      )}
      {step === 3 && (
        <FormSection3
          formValues={formValues}
          setFormValues={setFormValues}
          onSubmit={() => setStep(4)}
          onBack={() => setStep(2)}
        />
      )}
      {step === 4 && (
        <FormSection4
          formValues={formValues}
          setFormValues={setFormValues}
          onSubmit={() => setStep(5)}
          onBack={() => setStep(3)}
        />
      )}
      {step === 5 && (
        <FormPreview
          formValues={formValues}
          setFormValues={setFormValues}
          onSubmit={() => setStep(6)}
          onBack={() => setStep(4)}
        />
      )}
      {step === 6 && <FaceRecognition userData={formValues} />}
    </div>
  );
};

export default KycForm;
