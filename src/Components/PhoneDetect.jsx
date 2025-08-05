import React, { useRef, useEffect, useState } from "react";
import Webcam from "react-webcam";
import * as cocoSsd from "@tensorflow-models/coco-ssd";
import * as tf from "@tensorflow/tfjs";

const PhoneDetection = () => {
  const webcamRef = useRef(null);
  const [phoneDetected, setPhoneDetected] = useState(false);
  const [log, setLog] = useState([]);

  useEffect(() => {
    const detectPhone = async () => {
      const model = await cocoSsd.load();
      console.log("✅ COCO-SSD model loaded.");

      const interval = setInterval(async () => {
        if (
          webcamRef.current &&
          webcamRef.current.video.readyState === 4
        ) {
          const video = webcamRef.current.video;

          const predictions = await model.detect(video);

          const phoneFound = predictions.some(
            (p) => p.class === "cell phone" && p.score > 0.01
          );

          if (phoneFound) {
            if (!phoneDetected) {
              console.log("📱 Phone Detected!");
              setPhoneDetected(true);
              setLog((prev) => [
                ...prev,
                `⚠️ Phone detected at ${new Date().toLocaleTimeString()}`
              ]);
            }
          } else {
            setPhoneDetected(false);
          }
        }
      }, 2000); // Check every 2 seconds

      return () => clearInterval(interval);
    };

    detectPhone();
  }, [phoneDetected]);

  return (
    <div style={{ marginTop: "20px" }}>
      <Webcam
        ref={webcamRef}
        audio={false}
        width={640}
        height={480}
        screenshotFormat="image/jpeg"
        style={{
          border: "3px solid #222",
          borderRadius: "10px",
        }}
      />

      {phoneDetected && (
        <div style={{
          marginTop: "20px",
          padding: "15px",
          backgroundColor: "#ff4d4f",
          color: "white",
          fontWeight: "bold",
          borderRadius: "8px",
          fontSize: "18px",
        }}>
          ⚠️ Warning: Mobile Phone Detected! Please focus on the exam.
        </div>
      )}

      <div style={{ marginTop: "20px", textAlign: "left", maxWidth: "640px", margin: "auto" }}>
        <h3>📄 Detection Log:</h3>
        <ul>
          {log.map((entry, idx) => (
            <li key={idx}>{entry}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default PhoneDetection;
