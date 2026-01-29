import { useState } from "react";
import TranscriptPanel from "./components/TranscriptPanel";
import TranslationPanel from "./components/TranslationPanel";

export default function App() {
  const [transcript, setTranscript] = useState("");
  const [language, setLanguage] = useState("hi");

  return (
    <div className="app">
      <h1 className="logo">VOXA</h1>


      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        style={{ marginBottom: "20px", width: "100%", padding: "8px" }}
      >
        <option value="hi">Hindi</option>
        <option value="fr">French</option>
        <option value="en">English</option>
        <option value="es">Spanish</option>
      </select>

      <TranscriptPanel setTranscript={setTranscript} />
      <TranslationPanel transcript={transcript} language={language} />
    </div>
  );
}


