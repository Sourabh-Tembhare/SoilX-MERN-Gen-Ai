import React, { useRef, useState } from "react";
import { Button, Typography, Box } from "@mui/material";
import { data, useLocation, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import axios from "axios";
import toast from "react-hot-toast";
import OtpInput from "react-otp-input";

const Otp = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const data = location.state?.formData;

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const otpCardRef = useRef(null);
  const buttonRef = useRef(null);

  // 🌟 GSAP animations
  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(leftRef.current, { x: -100, opacity: 0, duration: 1 })
      .from(
        otpCardRef.current,
        { opacity: 0, scale: 0.95, y: 20, duration: 1 },
        "-=0.5"
      )
      .from(buttonRef.current, { opacity: 0, scale: 0.9, duration: 0.6 }, "-=0.4")
      .from(rightRef.current, { x: 100, opacity: 0, duration: 1 }, "-=1");
  }, []);

  // 🌱 Handle OTP Verification
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (otp.length < 4) {
      toast.error("Please enter a valid 4-digit OTP");
      return;
    }

data.otp = otp;
    const toastId = toast.loading("Verifying OTP...");
    console.log(data);
    

    try {
      setLoading(true);
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/signup`,
        data
      );

      if (!response.data.success) throw new Error("Invalid OTP");

      toast.dismiss(toastId);
      toast.success("OTP Verified Successfully!");
      setLoading(false);
      navigate("/login");
    } catch (error) {
      toast.dismiss(toastId);
      toast.error(error.response?.data?.message || "OTP verification failed");
      setLoading(false);
    }
  };

    const resendotp = async() => {
  

    const data1 = {
        email:data.email
    }

    
  

    const toastId = toast.loading("Sending otp...");

 try {
    setLoading(true);
const response = await axios.post(`${import.meta.env.VITE_API_URL}/create-otp`, data1);


       if(!response.data.success){
        throw new Error("Error occur during sending email");
       }
       toast.dismiss(toastId);
       toast.success(response.data.message);
  
       setLoading(false);


       
    
 } catch (error) {
    console.log(error);
    toast.dismiss(toastId);
    toast.error(error.response?.data?.message || "Something went wrong");
    setLoading(false);
    
 }

  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row overflow-hidden">
      {/* 🌿 Left Section */}
      <div
        ref={leftRef}
        className="w-full md:w-1/2 flex items-center justify-center bg-gradient-to-br from-green-800 via-green-700 to-green-600 text-white p-10"
      >
        <div className="text-center space-y-4 px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-wide">
            Soil<span className="text-lime-300">X</span>
          </h1>
          <p className="text-lg md:text-xl opacity-90">
            Smart AI Assistant for Modern Farming 🌾
          </p>
        </div>
      </div>

      {/* 🌾 Right Section (OTP Input Form) */}
      <div
        ref={rightRef}
        className="w-full md:w-1/2 flex items-center justify-center bg-white text-gray-800 p-6 md:p-10"
      >
        <Box
          ref={otpCardRef}
          sx={{
            width: "100%",
            maxWidth: 400,
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
            borderRadius: 4,
            p: 4,
            bgcolor: "#fff",
          }}
        >
          <Typography
            variant="h4"
            fontWeight="bold"
            className="text-green-700 mb-3 text-center"
          >
            Verify OTP
          </Typography>

          <Typography
            variant="body2"
            className="text-center text-gray-600 mb-6"
          >
            A 4-digit verification code has been sent to
            <br />
            <strong>{data?.email}</strong>
          </Typography>

          {/* OTP Input */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col items-center space-y-6"
          >
            <OtpInput
              value={otp}
              onChange={setOtp}
              numInputs={4}
              inputType="tel"
              renderSeparator={<span className="mx-2 text-gray-400">-</span>}
              renderInput={(props) => (
                <input
                  {...props}
                  className="w-12 h-12 md:w-14 md:h-14 text-center text-lg font-semibold border border-gray-300 rounded-xl shadow-sm focus:border-green-700 focus:ring-2 focus:ring-green-500 outline-none transition-all duration-200"
                />
              )}
            />

            {/* Verify Button */}
            <Button
              ref={buttonRef}
              type="submit"
              variant="contained"
              fullWidth
              disabled={loading}
              sx={{
                mt: 2,
                bgcolor: "green",
                "&:hover": { bgcolor: "darkgreen" },
                borderRadius: 3,
                py: 1.5,
                fontWeight: "bold",
                fontSize: "1rem",
              }}
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </Button>

            {/* Resend OTP */}
            <Typography
              variant="body2"
              className="text-sm text-gray-600 mt-3 text-center"
              
            >
              Didn’t receive the code?{" "}
              <span onClick={resendotp} className="text-green-700 font-semibold hover:underline cursor-pointer">
                Resend OTP
              </span>
            </Typography>
          </form>
        </Box>
      </div>
    </div>
  );
};

export default Otp;
