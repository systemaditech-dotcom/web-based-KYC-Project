import React, { useEffect, useRef, useState, useCallback } from "react";
import * as tf from "@tensorflow/tfjs";
import * as faceDetection from "@tensorflow-models/face-detection";
import * as faceapi from "@vladmandic/face-api";

const FaceRecognition = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const webcamStreamRef = useRef(null);

  const [detector, setDetector] = useState(null);
  const [labeledDescriptors, setLabeledDescriptors] = useState([]);
  const [faces, setFaces] = useState([]);

  // 🛑 Stop webcam
  const stopWebcam = useCallback(() => {
    if (webcamStreamRef.current) {
      webcamStreamRef.current.getTracks().forEach((track) => track.stop());
      webcamStreamRef.current = null;
    }
    if (videoRef.current) videoRef.current.srcObject = null;
  }, []);

  // 📦 Load models
  useEffect(() => {
    const loadModels = async () => {
      await tf.setBackend("webgl");
      await tf.ready();
      console.log("✅ TensorFlow backend:", tf.getBackend());

      // Load detector
      const model = faceDetection.SupportedModels.MediaPipeFaceDetector;
      const det = await faceDetection.createDetector(model, { runtime: "tfjs" });
      setDetector(det);
      console.log("✅ Face detector loaded");

      // Load recognition models (FaceNet equivalent in face-api)
      await faceapi.nets.ssdMobilenetv1.loadFromUri("/models");
      await faceapi.nets.faceRecognitionNet.loadFromUri("/models");
      await faceapi.nets.faceLandmark68Net.loadFromUri("/models");
      console.log("✅ FaceNet/Recognition models loaded");

      // Load labeled descriptors
      const labels = ["Alice", "Bob"]; // 👈 put your known names
      const descriptors = [];
      for (const label of labels) {
        const img = await faceapi.fetchImage(`/labeled_faces/${label}/1.jpg`);
        const detection = await faceapi
          .detectSingleFace(img)
          .withFaceLandmarks()
          .withFaceDescriptor();
        if (detection) {
          descriptors.push(new faceapi.LabeledFaceDescriptors(label, [detection.descriptor]));
        }
      }
      setLabeledDescriptors(descriptors);
      console.log("✅ Labeled descriptors loaded");
    };

    loadModels();
  }, []);

  // 🎥 Start webcam + run detection
  const startWebcam = useCallback(async () => {
    if (!videoRef.current || !detector) return;
    stopWebcam();

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      webcamStreamRef.current = stream;
      videoRef.current.srcObject = stream;
      videoRef.current.style.display = "block";

      const detectLoop = async () => {
        if (detector && videoRef.current) {
          // 1️⃣ Detect faces
          const detections = await detector.estimateFaces(videoRef.current);

          // 2️⃣ Convert to face-api input
          const fullDetections = await faceapi
            .detectAllFaces(videoRef.current)
            .withFaceLandmarks()
            .withFaceDescriptors();

          let results = [];
          if (labeledDescriptors.length > 0 && fullDetections.length > 0) {
            const matcher = new faceapi.FaceMatcher(labeledDescriptors, 0.6);
            results = fullDetections.map((fd) => matcher.findBestMatch(fd.descriptor));
          }

          setFaces(results);

          // 3️⃣ Draw
          const ctx = canvasRef.current.getContext("2d");
          ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
          ctx.drawImage(videoRef.current, 0, 0, canvasRef.current.width, canvasRef.current.height);

          results.forEach((match, i) => {
            const box = detections[i]?.box;
            if (!box) return;
            ctx.strokeStyle = "lime";
            ctx.lineWidth = 2;
            ctx.strokeRect(box.xMin, box.yMin, box.width, box.height);
            ctx.fillStyle = "lime";
            ctx.fillText(match.toString(), box.xMin, box.yMin - 5);
          });
        }
        requestAnimationFrame(detectLoop);
      };

      videoRef.current.onloadeddata = () => {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        detectLoop();
      };

      videoRef.current.play();
    } catch (err) {
      alert("Failed to access webcam: " + err);
    }
  }, [detector, labeledDescriptors, stopWebcam]);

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
        <video ref={videoRef} autoPlay muted className="absolute inset-0 w-full h-full object-cover" />
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      </div>
      <div className="mt-4">
        <h3 className="font-semibold">Results:</h3>
        <ul>
          {faces.length === 0 ? (
            // <li>😕 No face detected</li>
            <li> </li>
          ) : (
            faces.map((f, i) => <li key={i}>✅ {f.toString()}</li>)
          )}
        </ul>
      </div>
    </div>
  );
};

export default FaceRecognition;
