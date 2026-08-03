import { useEffect, useRef, useState } from "react";
import {
  FaMicrophone,
  FaMicrophoneSlash,
  FaVideo,
  FaVideoSlash,
  FaPhoneSlash,
  FaRobot,
  FaUserCircle,
  FaExpand,
  FaSignal,
  FaCircle,
  FaExternalLinkAlt,
} from "react-icons/fa";

import SpeechRecognition from "../components/SpeechRecognition";

function VideoCall() {
  const videoRef = useRef(null);

  const [stream, setStream] = useState(null);
  const [micOn, setMicOn] = useState(true);
  const [cameraOn, setCameraOn] = useState(true);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    startCamera();

    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(timer);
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
    } catch {
      alert("Camera Permission Denied");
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
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setStream(null);
  };

  const openMeet = () => {
    window.open("https://meet.google.com/", "_blank");
  };

  const fullScreen = () => {
    if (videoRef.current?.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
  };

  const formatTime = () => {
    const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  return (
    <div className="rounded-3xl bg-slate-900 border border-slate-800 overflow-hidden shadow-2xl text-white">
      {/* Header */}
      <div className="flex justify-between items-center px-6 py-5 border-b border-slate-800">
        <div>
          <h2 className="text-3xl font-bold text-cyan-400">Live AI Video Call</h2>
          <p className="text-slate-400 text-xs mt-1">Google Meet Style Real-Time Interface</p>
        </div>

        <div className="flex gap-3 text-xs">
          <span className="bg-red-600 px-4 py-2 rounded-full flex items-center gap-2 font-bold">
            <FaCircle className="animate-pulse text-[10px]" /> LIVE
          </span>
          <span className="bg-slate-800 px-4 py-2 rounded-full font-mono">{formatTime()}</span>
          <span className="bg-slate-800 px-4 py-2 rounded-full flex items-center gap-2">
            <FaSignal className="text-emerald-400" /> Strong
          </span>
        </div>
      </div>

      {/* Video Grid */}
      <div className="grid lg:grid-cols-2 gap-6 p-6">
        <div>
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-semibold text-cyan-300">Customer Feed</h3>
            <button onClick={fullScreen} className="bg-slate-800 hover:bg-slate-700 p-2 rounded-lg text-sm">
              <FaExpand />
            </button>
          </div>
          <div className="relative rounded-2xl overflow-hidden border border-slate-800">
            <video ref={videoRef} autoPlay muted playsInline className="w-full h-[340px] object-cover bg-black" />
            <div className="absolute bottom-4 left-4 bg-black/70 px-4 py-2 rounded-full flex items-center gap-2 text-xs">
              <FaUserCircle /> Customer Stream
            </div>
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-semibold text-cyan-300">QPilot Gemini Assistant</h3>
            <button onClick={openMeet} className="bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 rounded-xl text-xs flex items-center gap-2 font-bold">
              <FaExternalLinkAlt /> Google Meet
            </button>
          </div>
          <div className="h-[340px] rounded-2xl bg-slate-950 border border-slate-800 flex flex-col items-center justify-center">
            <div className="w-28 h-28 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center animate-pulse shadow-xl">
              <FaRobot className="text-6xl text-white" />
            </div>
            <h2 className="text-2xl font-bold mt-4">QPilot AI</h2>
            <p className="text-emerald-400 text-xs mt-1">● Connected & Analyzing</p>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="border-t border-slate-800 p-6 flex justify-center gap-5">
        <button
          onClick={toggleMic}
          className={`w-14 h-14 rounded-full flex items-center justify-center text-xl transition ${
            micOn ? "bg-emerald-600 hover:bg-emerald-500" : "bg-red-600 hover:bg-red-500"
          }`}
        >
          {micOn ? <FaMicrophone /> : <FaMicrophoneSlash />}
        </button>

        <button
          onClick={toggleCamera}
          className={`w-14 h-14 rounded-full flex items-center justify-center text-xl transition ${
            cameraOn ? "bg-blue-600 hover:bg-blue-500" : "bg-slate-700 hover:bg-slate-600"
          }`}
        >
          {cameraOn ? <FaVideo /> : <FaVideoSlash />}
        </button>

        <button onClick={endCall} className="w-14 h-14 rounded-full bg-red-600 hover:bg-red-500 flex items-center justify-center text-xl transition">
          <FaPhoneSlash />
        </button>
      </div>

      {/* Speech Sync */}
      <div className="px-6 pb-6">
        <SpeechRecognition />
      </div>
    </div>
  );
}

export default VideoCall;