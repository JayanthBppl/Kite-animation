import { useRef, useState, useEffect, useContext } from "react";
import Webcam from "react-webcam";
import { Button, Form, Spinner } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

function CameraCapture() {
  const webcamRef = useRef(null);
  const navigate = useNavigate();
  const { user, setUser, addKite } = useContext(AppContext);

  const [image, setImage] = useState(null);
  const [processedImage, setProcessedImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [devices, setDevices] = useState([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState("");

  useEffect(() => {
    if (!user) setUser({ name: "Test User", email: `test${Date.now()}@example.com` });
  }, [user, setUser]);

  useEffect(() => {
    async function getVideoDevices() {
      const deviceInfos = await navigator.mediaDevices.enumerateDevices();
      const videoDevices = deviceInfos.filter(d => d.kind === "videoinput");
      setDevices(videoDevices);
      if (videoDevices[0]) setSelectedDeviceId(videoDevices[0].deviceId);
    }
    getVideoDevices();
  }, []);

  const capture = () => {
    if (webcamRef.current) {
      const screenshot = webcamRef.current.getScreenshot();
      if (screenshot) setImage(screenshot);
    }
  };

  const removeBackground = async () => {
    if (!image) return;
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/remove-bg", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image }),
      });

      const data = await response.json();
      if (data.image) {
        setProcessedImage(data.image);

        // Add kite to global kitesList
        addKite({ image: data.image, user });

        // Navigate to KiteAnimation page immediately
        navigate("/animation");
      } else {
        alert("Background removal failed. Try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to remove background.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="text-center mt-3">
      <h2 className="mb-3">Capture Your Kite</h2>

      {!image && devices.length > 1 && (
        <Form.Select
          className="mb-3 w-auto mx-auto"
          value={selectedDeviceId}
          onChange={(e) => setSelectedDeviceId(e.target.value)}
        >
          {devices.map((device) => (
            <option key={device.deviceId} value={device.deviceId}>
              {device.label || `Camera ${device.deviceId}`}
            </option>
          ))}
        </Form.Select>
      )}

      {!image ? (
        <>
          <Webcam
            ref={webcamRef}
            audio={false}
            screenshotFormat="image/png"
            videoConstraints={{
              deviceId: selectedDeviceId ? { exact: selectedDeviceId } : undefined,
              width: 980,
              height: 720,
            }}
            style={{ width: "400px", borderRadius: "8px" }}
          />
          <br />
          <Button className="mt-3" onClick={capture}>📸 Capture</Button>
        </>
      ) : (
        <>
          <img
            src={processedImage || image}
            alt="Captured kite"
            width="300"
            className="mb-3"
            style={{ borderRadius: "8px", border: "2px solid #ccc" }}
          />
          <div className="mb-3">
            {!processedImage && (
              <Button variant="info" className="me-2" onClick={removeBackground}>
                {loading ? <Spinner animation="border" size="sm" /> : "Remove Background & Animate"}
              </Button>
            )}
            <Button
              variant="secondary"
              className="me-2"
              onClick={() => { setImage(null); setProcessedImage(null); }}
            >
              Retake
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

export default CameraCapture;
