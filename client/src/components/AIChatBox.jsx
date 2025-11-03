import React, { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import api from "../api/AxiosInstance";

const AIChatBox = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setResponse("");

    try {
      const res = await api.post("/ai/generate-job", { prompt });
      setResponse(res.data.jobText || "No response from AI.");
    } catch (error) {
      console.error(error);
      setResponse("Error generating response. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex gap-1.5 fixed bottom-6 right-6  bg-amber-500 hover:bg-orange-500 text-white p-3 rounded-full shadow-lg transition-all hover:scale-110 z-50"
      >
        {isOpen ? <X size={22} /> :
        <>
         <span>AI Help</span> <MessageCircle size={24}  />
        </>
         }
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-20 right-6 bg-[#11182b] border border-[#2a365a] rounded-2xl shadow-2xl w-80 md:w-[500px] p-4 z-50 transition-all">
          <h2 className="text-lg font-semibold text-white mb-2 flex justify-between items-center">
            🤖 AI Job Assistant
          </h2>

          <div className="bg-[#1e2b4a] p-2 rounded-lg mb-3 h-40 overflow-y-auto text-gray-300 whitespace-pre-wrap">
            {response || "👋 Describe the job role and I’ll help you write it!"}
          </div>

          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g. I need a React developer..."
            className="w-full p-2 bg-[#1e2b4a] text-gray-200 border border-[#2a365a] rounded-lg mb-2 resize-none"
            rows={2}
          />

          <button
            onClick={handleGenerate}
            disabled={loading}
            className={`w-full py-2 rounded-lg text-white font-medium ${
              loading
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-blue-500"
            }`}
          >
            {loading ? "Generating..." : "Generate Description"}
          </button>
        </div>
      )}
    </>
  );
};

export default AIChatBox;
