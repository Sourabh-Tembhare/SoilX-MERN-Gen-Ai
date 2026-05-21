import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { GoogleGenerativeAI } from "@google/generative-ai";
import toast from "react-hot-toast";

const ChatWithForm = () => {
  const navigate = useNavigate();
  const messagesEndRef = useRef(null);

  const [step, setStep] = useState("form");
  const [loading, setLoading] = useState(false);

  const [soilData, setSoilData] = useState({
    ph: "",
    moisture: "",
    crop: "",
  });

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  // image states
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const cropOptions = [
    "Rice",
    "Wheat",
    "Maize",
    "Sugarcane",
    "Cotton",
    "Soybean",
    "Barley",
    "Millet",
    "Sorghum",
    "Potato",
    "Tomato",
    "Onion",
    "Chili",
    "Cauliflower",
    "Carrot",
    "Peas",
    "Banana",
    "Mango",
    "Papaya",
    "Grapes",
    "Apple",
  ];

  //--------------------------------------------
  // session storage
  //--------------------------------------------
  useEffect(() => {
    const saved = sessionStorage.getItem("soilx_chat");

    if (saved) {
      setMessages(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    sessionStorage.setItem("soilx_chat", JSON.stringify(messages));
  }, [messages]);

  //--------------------------------------------
  // auto scroll
  //--------------------------------------------
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  //--------------------------------------------
  // form submit
  //--------------------------------------------
  const handleFormSubmit = (e) => {
    e.preventDefault();

    const ph = parseFloat(soilData.ph);
    const moisture = parseFloat(soilData.moisture);

    if (ph < 0 || ph > 14) {
      toast.error("pH must be between 0-14");
      return;
    }

    if (moisture < 0 || moisture > 100) {
      toast.error("Moisture must be between 0-100%");
      return;
    }

    setStep("chat");

    const firstMsg = {
      id: Date.now(),
      sender: "ai",
      text: `✅ Soil registered successfully

Crop: ${soilData.crop}
pH: ${soilData.ph}
Moisture: ${soilData.moisture}%

You can now ask farming questions or upload crop image.`,
    };

    setMessages([firstMsg]);
  };

  //--------------------------------------------
  // image upload
  //--------------------------------------------
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setSelectedImage(file);
    setImagePreview(URL.createObjectURL(file));
  };

  //--------------------------------------------
  // fake image analysis
  //--------------------------------------------
  const generateFakeImageResponse = () => {
    const responses = [
      `📸 ${soilData.crop} crop image analyzed

✅ Plant condition: Good

Leaves look healthy with minor yellow patches.
No major disease detected.

Recommendation:
• Continue proper irrigation
• Add organic fertilizer
• Monitor pest activity weekly`,

      `📸 ${soilData.crop} crop image analyzed

⚠️ Plant condition: Moderate

Leaves show signs of nutrient deficiency.
Possible nitrogen shortage.

Recommendation:
• Use nitrogen fertilizer
• Improve watering schedule
• Check leaf infection regularly`,

      `📸 ${soilData.crop} crop image analyzed

❌ Plant condition: Poor

Possible fungal infection detected.
Leaves show dark spots.

Recommendation:
• Use fungicide spray
• Remove infected leaves
• Avoid overwatering`,
    ];

    return responses[Math.floor(Math.random() * responses.length)];
  };

  //--------------------------------------------
  // send message
  //--------------------------------------------
  const handleSend = async () => {
    if (!input.trim() && !selectedImage) return;

    // if image selected -> fake response
    if (selectedImage) {
      const userImageMsg = {
        id: Date.now(),
        sender: "user",
        text: input || "Uploaded crop image",
        image: imagePreview,
      };

      const aiMsg = {
        id: Date.now() + 1,
        sender: "ai",
        text: generateFakeImageResponse(),
      };

      setMessages((prev) => [...prev, userImageMsg, aiMsg]);

      setInput("");
      setSelectedImage(null);
      setImagePreview("");

      return;
    }

    //--------------------------------------------
    // normal Gemini chat
    //--------------------------------------------
    setLoading(true);

    try {
      const genAI = new GoogleGenerativeAI(
        import.meta.env.VITE_GEMINI_API_KEY
      );

      const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash",
      });

      const userMsg = {
        id: Date.now(),
        sender: "user",
        text: input,
      };

      setMessages((prev) => [...prev, userMsg]);

      const history = messages
        .map(
          (msg) =>
            `${msg.sender === "user" ? "User" : "AI"}: ${msg.text}`
        )
        .join("\n");

      const prompt = `
You are SoilX AI farming assistant.

Give structured detailed responses in this format:

1. Problem Analysis
2. Cause
3. Solution
4. Prevention Tips

Farmer Data:
Crop: ${soilData.crop}
pH: ${soilData.ph}
Moisture: ${soilData.moisture}

Chat History:
${history}

User Question:
${input}
`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const output = response.text();

      const aiMsg = {
        id: Date.now() + 1,
        sender: "ai",
        text: output,
      };

      setMessages((prev) => [...prev, aiMsg]);

      setInput("");
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  //--------------------------------------------
  // enter press
  //--------------------------------------------
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <div className="min-h-screen bg-[#212121] text-white flex flex-col">
      
      {/* Header */}
      <div className="border-b border-gray-700 p-4 flex justify-between">
        <h1
          onClick={() => navigate("/")}
          className="text-xl font-bold text-green-400 cursor-pointer"
        >
          🌱 SoilX
        </h1>
      </div>

      {step === "form" ? (
        <div className="flex-1 flex justify-center items-center p-4">
          <form
            onSubmit={handleFormSubmit}
            className="bg-[#2f2f2f] p-6 rounded-xl w-full max-w-md space-y-4"
          >
            <h2 className="text-center text-xl font-bold">
              Enter Soil Details
            </h2>

            <input
              type="number"
              placeholder="Soil pH (0-14)"
              value={soilData.ph}
              onChange={(e) =>
                setSoilData({
                  ...soilData,
                  ph: e.target.value,
                })
              }
              className="w-full p-3 rounded bg-[#40414f]"
            />

            <input
              type="number"
              placeholder="Moisture % (0-100)"
              value={soilData.moisture}
              onChange={(e) =>
                setSoilData({
                  ...soilData,
                  moisture: e.target.value,
                })
              }
              className="w-full p-3 rounded bg-[#40414f]"
            />

            <select
              value={soilData.crop}
              onChange={(e) =>
                setSoilData({
                  ...soilData,
                  crop: e.target.value,
                })
              }
              className="w-full p-3 rounded bg-[#40414f]"
            >
              <option value="">Select Crop</option>

              {cropOptions.map((crop, index) => (
                <option key={index} value={crop}>
                  {crop}
                </option>
              ))}
            </select>

            <button className="w-full bg-green-500 text-black p-3 rounded font-bold">
              Start Chat
            </button>
          </form>
        </div>
      ) : (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`mb-4 flex ${
                  msg.sender === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[70%] rounded-xl p-3 ${
                    msg.sender === "user"
                      ? "bg-green-500 text-black"
                      : "bg-[#2f2f2f]"
                  }`}
                >
                  {msg.image && (
                    <img
                      src={msg.image}
                      alt="uploaded"
                      className="w-48 rounded-lg mb-2"
                    />
                  )}

                  <p className="whitespace-pre-line">
                    {msg.text}
                  </p>
                </div>
              </div>
            ))}

            <div ref={messagesEndRef}></div>
          </div>

          {/* Image preview before send */}
          {imagePreview && (
            <div className="px-4 pb-2">
              <div className="relative w-32">
                <img
                  src={imagePreview}
                  alt="preview"
                  className="rounded-lg"
                />

                <button
                  onClick={() => {
                    setSelectedImage(null);
                    setImagePreview("");
                  }}
                  className="absolute top-1 right-1 bg-red-500 px-2 rounded"
                >
                  X
                </button>
              </div>
            </div>
          )}

          {/* Input area */}
          <div className="p-4 border-t border-gray-700 bg-[#212121]">
            <div className="flex items-center gap-2 bg-[#2f2f2f] rounded-xl p-2">
              
              <label className="cursor-pointer px-3 text-xl">
                📎
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handleImageChange}
                />
              </label>

              <input
                type="text"
                placeholder="Ask anything about farming..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1 bg-transparent outline-none"
              />

              <button
                onClick={handleSend}
                disabled={loading}
                className="bg-green-500 text-black px-4 py-2 rounded-lg"
              >
                {loading ? "..." : "Send"}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ChatWithForm;