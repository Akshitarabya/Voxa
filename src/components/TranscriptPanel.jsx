import { useEffect, useRef, useState } from "react";

export default function TranscriptPanel({ setTranscript }) {
  const [listening, setListening] = useState(false);
  const [text, setText] = useState("");
  const recognitionRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      let finalText = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        finalText += event.results[i][0].transcript;
      }
      setText(finalText);
      setTranscript(finalText);
    };

    recognitionRef.current = recognition;
  }, [setTranscript]);

  const toggleMic = () => {
    if (listening) {
      recognitionRef.current.stop();
      setListening(false);
    } else {
      recognitionRef.current.start();
      setListening(true);
    }
  };

  return (
    <div className="card speech-box">
      <div className="card-title">🎤 Speech Input</div>

      <button className="mic-btn" onClick={toggleMic}>
        {listening ? "Stop Mic" : "Start Mic"}
      </button>

      <div className="output">
        {text || "Speak something to translate..."}
      </div>
    </div>
  );
}
