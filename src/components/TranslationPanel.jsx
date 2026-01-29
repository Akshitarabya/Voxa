import { useEffect, useState } from "react";

export default function TranslationPanel({ transcript, language }) {
  const [translated, setTranslated] = useState("");

  useEffect(() => {
    if (!transcript) {
      setTranslated("");
      return;
    }

    const translate = async () => {
      const res = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
          transcript
        )}&langpair=en|${language}`
      );
      const data = await res.json();
      setTranslated(data.responseData.translatedText);
    };

    translate();
  }, [transcript, language]);

  return (
    <div className="card translation-box">
      <div className="card-title">🌸 Translation</div>

      <div className="output">
        {translated || "Translation will appear here..."}
      </div>
    </div>
  );
}






