import React, { useEffect, useRef, useState, useCallback } from "react";
import * as faceapi from "face-api.js";

const FaceRecognition = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [results, setResults] = useState([]);
  const webcamStreamRef = useRef(null);
  
  
  const [faceMatcher, setFaceMatcher] = useState(null);
  

  
  const loadLabeledImages = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/labels"); // backend route
      const labels = await response.json();

      return Promise.all(
        labels.map(async (label) => {
          const descriptions = [];
          for (let i = 1; i <= 2; i++) {
            try {
              const img = await faceapi.fetchImage(`/labeled_faces/${label}/${i}.jpg`);
              const detection = await faceapi
                .detectSingleFace(img, new faceapi.TinyFaceDetectorOptions())
                .withFaceLandmarks()
                .withFaceDescriptor();

              if (detection) {
                descriptions.push(detection.descriptor);
              }
            } catch (err) {
              console.warn(`⚠️ Could not load image for ${label}/${i}.jpg ${err}`);
            }
          }

          return new faceapi.LabeledFaceDescriptors(label, descriptions);
        })
      );
    } catch (error) {
      console.error("❌ Failed to load labels:", error);
      return [];
    }
  };



  // 🛑 Stop webcam
  const stopWebcam = useCallback(() => {
    if (webcamStreamRef.current) {
      webcamStreamRef.current.getTracks().forEach((track) => track.stop());
      webcamStreamRef.current = null;
    }
    if (videoRef.current) videoRef.current.srcObject = null;
  }, []);




  // 🖼️ Loop: draw video frame + run recognition
  const updateCanvasFromVideo = useCallback(async () => {
    if (!webcamStreamRef.current || !modelsLoaded) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);

    // Run detection
    const detections = await faceapi
      .detectAllFaces(videoRef.current, new faceapi.TinyFaceDetectorOptions())
      .withFaceLandmarks()
      .withFaceDescriptors();

    if (!faceMatcher) {
      setResults(["Loading faces..."]);
    } else if (detections.length === 0) {
      setResults(["😕 No face detected"]);
    } else {

      // if (!faceMatcher) {
      //   // console.warn("⚠️ Face matcher not ready yet.");
      //   setResults(["Loading faces..."]);
      //   return;
      // }

      const resultsArr = detections.map((d) => {
        const bestMatch = faceMatcher.findBestMatch(d.descriptor);
        return bestMatch.label === "unknown" ? "❌ Unknown" : `✅ ${bestMatch.label}`;
      });

      setResults(resultsArr);

      // setResults(detections.map((d, i) => `Face ${i + 1}`));

      detections.forEach((detection, i) => {
        const box = detection.detection.box;
        ctx.strokeStyle = "lime";
        ctx.lineWidth = 2;
        ctx.strokeRect(box.x, box.y, box.width, box.height);
        ctx.fillStyle = "lime";
        ctx.fillText(`Face ${i + 1}`, box.x, box.y - 5);

      });
    }

    requestAnimationFrame(updateCanvasFromVideo);
  }, [modelsLoaded, faceMatcher]);


  // 📦 Load face-api models (once)
  useEffect(() => {
    
    const loadModels = async () => {
      await Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri("/models"),
        faceapi.nets.faceLandmark68Net.loadFromUri("/models"),
        faceapi.nets.faceRecognitionNet.loadFromUri("/models"),
      ]);
      setModelsLoaded(true);
      console.log("✅ Models loaded");
      const labeledDescriptors = await loadLabeledImages();
      setFaceMatcher(new faceapi.FaceMatcher(labeledDescriptors, 0.6));
    };
    loadModels();
  }, []);

  // 🎥 Start webcam
  const startWebcam = useCallback(async () => {
    if (!videoRef.current) return;
    stopWebcam(); // Just in case

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      webcamStreamRef.current = stream;
      videoRef.current.srcObject = stream;
      videoRef.current.style.display = "block";


      videoRef.current.onloadeddata = () => {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        console.log("🎥 Webcam ready:", videoRef.current.videoWidth, videoRef.current.videoHeight);

        requestAnimationFrame(updateCanvasFromVideo);
      };

      videoRef.current.play();
    } catch (err) {
      alert("Failed to access webcam: " + err);
    }
  }, [updateCanvasFromVideo, stopWebcam]);


  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="text-xl font-bold">Face Recognition</h2>

      <div className="flex gap-2">
        <button onClick={startWebcam} className="px-4 py-2 bg-blue-500 text-white rounded">
          Start Webcam
        </button>
        <button onClick={stopWebcam} className="px-4 py-2 bg-red-500 text-white rounded">
          Stop Webcam
        </button>
      </div>

      <div className="relative w-[480px] h-[360px] bg-black">
        {/* Keep <video> visible (like vanilla), just position it */}
        <video ref={videoRef} autoPlay muted className="absolute inset-0 w-full h-full object-cover" />
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      </div>

      <div className="mt-4">
        <h3 className="font-semibold">Results:</h3>
        <ul>
          {results.map((res, i) => (
            <li key={i}>{res}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default FaceRecognition;
