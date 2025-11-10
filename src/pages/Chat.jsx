import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { OpenAI } from "openai/client.js";
import toast from "react-hot-toast";

const ChatWithForm = () => {
  const [step, setStep] = useState("form"); // 'form' or 'chat'
  const [soilData, setSoilData] = useState({ ph: "", moisture: "", crop: "" });
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const cropOptions = [
    "Rice", "Wheat", "Maize", "Sugarcane", "Cotton", "Soybean", "Barley",
    "Millet", "Sorghum", "Potato", "Tomato", "Onion", "Chili", "Cauliflower",
    "Carrot", "Peas", "Banana", "Mango", "Papaya", "Grapes", "Apple"
  ];

  // 👇 Persist chat in session storage
  useEffect(() => {
    const savedMessages = sessionStorage.getItem("soilx_chat");
    if (savedMessages) setMessages(JSON.parse(savedMessages));
  }, []);

  useEffect(() => {
    sessionStorage.setItem("soilx_chat", JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const phValue = parseFloat(soilData.ph);
    const moistureValue = parseFloat(soilData.moisture);

    if (!soilData.crop || isNaN(phValue) || isNaN(moistureValue)) return;

    if (phValue < 0 || phValue > 14) {
      alert("pH must be between 0 and 14");
      return;
    }

    if (moistureValue < 0 || moistureValue > 100) {
      alert("Moisture must be between 0% and 100%");
      return;
    }

    setStep("chat");
    const firstMessage = {
      id: Date.now(),
      text: `Thanks! Based on your inputs (pH: ${soilData.ph}, Moisture: ${soilData.moisture}, Crop: ${soilData.crop}), let's get started!`,
      sender: "ai",
    };
    setMessages([firstMessage]);
    handleSend(true);
  };

  const handleSend = async (qs) => {
    if (!qs && !input.trim()) return;
    setLoading(true);

    const client = new OpenAI({
      apiKey: import.meta.env.VITE_OPENAI_KEY,
      dangerouslyAllowBrowser: true,
    });

    try {
      // 🧠 Build full chat memory
      const context = [
        {
          role: "system",
          content:
            "You are an expert agricultural AI assistant named SoilX. You provide advice on farming, crop selection, soil analysis, irrigation, pest management, and yield optimization. You should be friendly, concise, and practical. Use the user's soil readings and farm information to give actionable suggestions.",
        },
        {
          role: "developer",
          content: "Always give short and simple ans.",
        },
        ...messages.map((msg) => ({
          role: msg.sender === "user" ? "user" : "assistant",
          content: msg.text,
        })),
        {
          role: "user",
          content: qs
            ? `My soil pH is ${soilData.ph}, moisture is ${soilData.moisture}, and crop is ${soilData.crop}. Can I ask my questions?`
            : input,
        },
      ];

      const response = await client.responses.create({
        input: context,
        model: "gpt-4o-mini",
        instructions: `You are SoilX, a highly focused AI farming assistant. Provide concise, practical answers based on soil readings, crop recommendations, irrigation, pest and disease management, and yield optimization. Respond out of scope for unrelated questions.`,
      });

      const output = response.output_text;

      if (!qs) {
        const userMsg = { id: Date.now(), text: input, sender: "user" };
        setMessages((prev) => [...prev, userMsg]);
        setInput("");
      }

      const aiMsg = { id: Date.now() + 1, text: output, sender: "ai" };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (error) {
      toast.error("Internal Server Error");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 text-white flex flex-col">
      {/* Header */}
      <div className="p-4 bg-black/80 backdrop-blur-lg border-b border-gray-700 shadow-2xl">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-0">
          <div
            onClick={() => navigate("/")}
            className="flex items-center space-x-3 cursor-pointer group transition-all duration-300 hover:scale-105"
          >
            <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-400 rounded-lg flex items-center justify-center group-hover:from-green-300 group-hover:to-blue-300 transition-all duration-300">
              <span className="text-gray-900 font-bold text-lg">🌱</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent group-hover:from-green-300 group-hover:to-blue-300 transition-all duration-300">
                SoilX
              </h1>
              <p className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors">
                AI Assistant
              </p>
            </div>
          </div>
          <div className="hidden sm:block">
            <p className="text-gray-400 text-sm">Click logo to return home</p>
          </div>
        </div>
      </div>

      {step === "form" ? (
        <div className="flex-1 flex justify-center items-center p-4">
          <form
            onSubmit={handleFormSubmit}
            className="w-full max-w-md bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl p-6 flex flex-col gap-4 shadow-2xl transition-all duration-300 hover:border-green-400 hover:shadow-green-400/10"
          >
            <h2 className="text-2xl font-bold text-green-400 text-center mb-2">
              Enter Your Soil Readings
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-2 text-sm font-medium">Soil pH</label>
                <input
                  type="number"
                  min="0"
                  max="14"
                  step="0.1"
                  required
                  value={soilData.ph}
                  onChange={(e) => setSoilData({ ...soilData, ph: e.target.value })}
                  placeholder="0 - 14"
                  className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400 transition-colors"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2 text-sm font-medium">Soil Moisture (%)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  required
                  value={soilData.moisture}
                  onChange={(e) => setSoilData({ ...soilData, moisture: e.target.value })}
                  placeholder="0 - 100%"
                  className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400 transition-colors"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2 text-sm font-medium">Crop Type</label>
                <select
                  required
                  value={soilData.crop}
                  onChange={(e) => setSoilData({ ...soilData, crop: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400 transition-colors"
                >
                  <option value="" disabled>Select a crop</option>
                  {cropOptions.map((crop, index) => (
                    <option key={index} value={crop}>{crop}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-green-400 text-gray-900 font-bold rounded-lg hover:bg-blue-400 transition-all duration-300 hover:translate-y-[-2px] shadow-lg hover:shadow-green-400/25 text-lg"
            >
              Start AI Chat
            </button>
          </form>
        </div>
      ) : (
        <div className="flex-1 flex flex-col max-w-6xl mx-auto w-full">
          <div className="flex-1 p-4 overflow-y-auto bg-black/30 border border-gray-700 rounded-lg m-4 backdrop-blur-sm">
            <div className="space-y-4 py-2">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] sm:max-w-[70%] p-4 rounded-2xl backdrop-blur-sm border transition-all duration-300 hover:translate-y-[-2px] ${
                      msg.sender === "user"
                        ? "bg-green-400/90 text-gray-900 border-green-400/50 shadow-lg shadow-green-400/30 hover:shadow-green-400/40"
                        : "bg-white/10 text-gray-100 border-gray-600 shadow-lg shadow-black/30 hover:shadow-white/10"
                    }`}
                  >
                    <p className={`text-sm sm:text-base ${msg.sender === "user" ? "font-semibold" : "font-normal"}`}>
                      {msg.text}
                    </p>
                    <p className={`text-xs mt-2 text-right ${msg.sender === "user" ? "text-gray-700" : "text-gray-400"}`}>
                      {msg.sender === "user" ? "You" : "SoilX AI"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div ref={messagesEndRef} />
          </div>

          <div className="flex flex-col sm:flex-row p-4 bg-black/50 backdrop-blur-lg border-t border-gray-700 gap-2 sm:gap-4">
            <input
              type="text"
              placeholder="Ask about soil health, crop recommendations, or farming advice..."
              value={input}
              disabled={loading}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1 px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400 transition-colors"
            />
            <button
              onClick={() => handleSend()}
              disabled={loading}
              className="bg-green-400 text-gray-900 w-full sm:w-14 py-3 sm:h-12 rounded-lg hover:bg-blue-400 transition-all duration-300 hover:translate-y-[-2px] shadow-lg hover:shadow-green-400/25 flex items-center justify-center"
            >
              {
                loading ? <i class="fa-solid fa-spinner animate-spin "></i> :    <svg
                className="w-5 h-5 sm:w-6 sm:h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
              }
           
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatWithForm;
