import { useState } from "react";

export default function MeetingAssistant() {

  const [transcript, setTranscript] = useState("");
  const [suggestion, setSuggestion] = useState("");

  const getSuggestion = async () => {
    const res = await fetch("/api/suggest", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        transcript,
        client_info: "Enterprise SaaS prospect",
        objective: "Close discovery call"
      })
    });

    const data = await res.json();
    setSuggestion(data.suggestion);
  };

  return (
    <div className="p-6">
      <textarea
        value={transcript}
        onChange={(e) => setTranscript(e.target.value)}
        className="border w-full p-3"
        rows={8}
      />

      <button
        onClick={getSuggestion}
        className="bg-blue-500 text-white px-4 py-2 mt-3"
      >
        Generate Suggestion
      </button>

      <div className="mt-5">
        <h2>AI Suggestion</h2>
        <p>{suggestion}</p>
      </div>
    </div>
  );
}