import React, { useRef, useState } from "react";
import { TextField, Button, Typography } from "@mui/material";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import axios from "axios";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

const SignUp = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const [loading,setLoading] = useState(false);
  const navigate =   useNavigate();

  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const buttonRef = useRef(null);
  const inputsRef = useRef([]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    

    const data = {
        email:formData.email
    }

    
    if(formData.password.length < 6){
        toast.error("Password must include 6 characters");
        return;
    }

    const toastId = toast.loading("Sending otp...");

 try {
    setLoading(true);
const response = await axios.post(`${import.meta.env.VITE_API_URL}/create-otp`, data);


       if(!response.data.success){
        throw new Error("Error occur during sending email");
       }
       toast.dismiss(toastId);
       toast.success(response.data.message);
       navigate("/otp",{state:{formData}})
       setLoading(false);


       
    
 } catch (error) {
    console.log(error);
    toast.dismiss(toastId);
    toast.error(error.response?.data?.message || "Something went wrong");
    setLoading(false);
    
 }

  };

  // GSAP animations using useGSAP
  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from(leftRef.current, { x: -100, opacity: 0, duration: 1 })
      .from(
        inputsRef.current,
        { opacity: 0, y: 20, stagger: 0.15, duration: 0.6 },
        "-=0.5"
      )
      .from(buttonRef.current, { opacity: 0, scale: 0.9, duration: 0.5 }, "-=0.3")
      .from(rightRef.current, { x: 100, opacity: 0, duration: 1 }, "-=1");
  }, []);

  return (
    <div className="min-h-screen flex flex-col md:flex-row overflow-hidden">
      {/* Left Side - Sign Up Form */}
      <div
        ref={leftRef}
        className="w-full md:w-1/2 flex items-center justify-center bg-white text-gray-800 p-10"
      >
        <div className="w-full max-w-md">
          <Typography
            variant="h4"
            fontWeight="bold"
            className="text-green-700 mb-6 text-center"
            gutterBottom
          >
            Create Account
          </Typography>

          <form onSubmit={handleSubmit} className="space-y-5">
            <TextField
              label="Full Name"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              fullWidth
              required
              inputRef={(el) => (inputsRef.current[0] = el)}
            />

            <TextField
              label="Email Address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              fullWidth
              required
              inputRef={(el) => (inputsRef.current[1] = el)}
            />

            <TextField
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              fullWidth
              required
              helperText="Password must be at least 6 characters"
              inputRef={(el) => (inputsRef.current[2] = el)}
            />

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
                borderRadius: 2,
                py: 1.5,
                fontWeight: "bold",
              }}
            >
              Sign Up
            </Button>
          </form>

          <Typography variant="body2" className="mt-4 text-center">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-green-700 font-semibold hover:underline"
            >
              Log in
            </Link>
          </Typography>
        </div>
      </div>

      {/* Right Side - Branding Section */}
      <div
        ref={rightRef}
        className="hidden md:flex w-1/2 items-center justify-center bg-gradient-to-br from-green-800 via-green-700 to-green-600 text-white"
      >
        <div className="text-center space-y-3 px-6">
          <h1 className="text-5xl font-extrabold tracking-wide">
            Soil<span className="text-lime-300">X</span>
          </h1>
          <p className="text-lg opacity-90">
            Smart AI Assistant for Modern Farming 🌾
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
