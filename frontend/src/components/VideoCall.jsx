import { useEffect, useRef, useState } from "react";
import {
  FaMicrophone,
  FaMicrophoneSlash,
  FaVideo,
  FaVideoSlash,
  FaPhoneSlash,
  FaUserCircle,
  FaRobot,
} from "react-icons/fa";

import SpeechRecognition from "../components/SpeechRecognition";

function VideoCall() {
  const videoRef = useRef(null);

  const [stream, setStream] = useState(null);
  const [micOn, setMicOn] = useState(true);
  const [cameraOn, setCameraOn] = useState(true);

  useEffect(() => {
    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const startCamera = async () => {
    try {
      const media = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      if (videoRef.current) {
        videoRef.current.srcObject = media;
      }

      setStream(media);
    } catch (error) {
      console.error(error);
      alert("Camera / Microphone permission denied.");
    }
  };

  const toggleMic = () => {
    if (!stream) return;

    stream.getAudioTracks().forEach((track) => {
      track.enabled = !track.enabled;
    });

    setMicOn(!micOn);
  };

  const toggleCamera = () => {
    if (!stream) return;

    stream.getVideoTracks().forEach((track) => {
      track.enabled = !track.enabled;
    });

    setCameraOn(!cameraOn);
  };

  const endCall = () => {
    if (!stream) return;

    stream.getTracks().forEach((track) => track.stop());

    setStream(null);

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  return (
    <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-3xl font-bold text-cyan-400">
          📹 Live AI Video Call
        </h2>

        <span className="bg-green-600 px-4 py-2 rounded-full text-sm">
          ● LIVE
        </span>

      </div>

      {/* Video Section */}
      <div className="grid lg:grid-cols-2 gap-6">

        {/* Customer */}
        <div>

          <h3 className="mb-3 text-lg font-semibold text-cyan-300">
            Customer
          </h3>

          <div className="relative">

            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              className="rounded-2xl w-full h-[320px] bg-black object-cover"
            />

            <div className="absolute bottom-4 left-4 bg-black/70 px-3 py-1 rounded-full text-sm">
              <FaUserCircle className="inline mr-2" />
              Customer
            </div>

          </div>

        </div>

        {/* AI Agent */}
        <div>

          <h3 className="mb-3 text-lg font-semibold text-cyan-300">
            AI Assistant
          </h3>

          <div className="h-[320px] rounded-2xl bg-slate-800 flex flex-col justify-center items-center">

            <div className="w-28 h-28 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center">

              <FaRobot className="text-6xl text-white" />

            </div>

            <h2 className="text-2xl font-bold mt-6">
              QPilot AI
            </h2>

            <p className="text-green-400 mt-2">
              Connected
            </p>

            <p className="text-slate-400 text-sm mt-2">
              Listening...
            </p>

          </div>

        </div>

      </div>

      {/* Controls */}
      <div className="flex justify-center gap-6 mt-8">

        <button
          onClick={toggleMic}
          className={`w-14 h-14 rounded-full flex items-center justify-center text-xl transition ${
            micOn ? "bg-green-600" : "bg-red-600"
          }`}
        >
          {micOn ? <FaMicrophone /> : <FaMicrophoneSlash />}
        </button>

        <button
          onClick={toggleCamera}
          className={`w-14 h-14 rounded-full flex items-center justify-center text-xl transition ${
            cameraOn ? "bg-blue-600" : "bg-gray-600"
          }`}
        >
          {cameraOn ? <FaVideo /> : <FaVideoSlash />}
        </button>

        <button
          onClick={endCall}
          className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center text-xl"
        >
          <FaPhoneSlash />
        </button>

      </div>

      {/* Speech Recognition */}
      <div className="mt-10">

        <SpeechRecognition />

      </div>

    </div>
  );
}

export default VideoCall;