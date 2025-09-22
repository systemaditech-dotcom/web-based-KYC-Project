import { useState } from "react";
import FaceRecognition from "../components/FaceRecognition";
import FormSection3 from "../components/FormSection3";
import FormSection4 from "../components/FormSection4";
import { useEffect } from "react";
import FormPreviewChecker from "../components/FromPreviewChecker"

const CheckerUserVerification = () => {
    const [step, setStep] = useState(1);
    const [id, setId] = useState("");

    // ✅ single object for all values (persists across steps)
    const [formValues, setFormValues] = useState({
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

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        setId(params.get("id"));
        console.log(id);
    }, [id]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            {step === 1 && (
                <FormSection3
                    formValues={formValues}
                    setFormValues={setFormValues}
                    onSubmit={() => setStep(2)}
                    onBack={() => setStep(1)}
                />
            )}
            {step === 2 && (
                <FormSection4
                    formValues={formValues}
                    setFormValues={setFormValues}
                    onSubmit={() => setStep(3)}
                    onBack={() => setStep(1)}
                />
            )}
            {step === 3 && (
                <FormPreviewChecker
                    formValues={formValues}
                    setFormValues={setFormValues}
                    onSubmit={() => setStep(4)}
                    onBack={() => setStep(2)}
                    id
                />
            )}
            {step === 4 && <FaceRecognition userData={formValues} />}
        </div>
    );
};

export default CheckerUserVerification;
