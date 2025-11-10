import React, { useRef, useState } from "react";
import { Button, TextField, Typography } from "@mui/material";
import { useNavigate, Link } from "react-router-dom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import axios from "axios";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { setToken } from "../../redux/slices/authSlice";
import { setProfileData } from "../../redux/slices/profileSlice";

const Login = () => {
  const navigate = useNavigate();
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const formRef = useRef(null);
  const buttonRef = useRef(null);
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  // GSAP Animations
  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(leftRef.current, { x: -150, opacity: 0, duration: 1 })
      .from(formRef.current, { y: 30, opacity: 0, duration: 0.8 }, "-=0.5")
      .from(buttonRef.current, { scale: 0.8, opacity: 0, duration: 0.6 }, "-=0.4")
      .from(rightRef.current, { x: 150, opacity: 0, duration: 1 }, "-=0.9");
  }, []);

  // Handle Input
  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Handle Login
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      toast.error("Please fill all fields!");
      return;
    }

    const toastId = toast.loading("Logging in...");
    try {
      setLoading(true);
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/login`, formData);

      if (!res.data.success) throw new Error(res.data.message || "Login failed");

      toast.dismiss(toastId);
      dispatch(setToken(res.data.userDeatails.token));
      dispatch(setProfileData(res.data.userDeatails))
      toast.success("Login Successful!");
      setLoading(false);
      navigate("/");
    } catch (err) {
      toast.dismiss(toastId);
      toast.error(err.response?.data?.message || "Invalid credentials");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row overflow-hidden">
      {/* Left Section */}
      <div
        ref={leftRef}
        className="w-full md:w-1/2 flex flex-col items-center justify-center bg-white text-gray-800 p-10"
      >
        <Typography
          variant="h4"
          fontWeight="bold"
          className="text-green-700 mb-6 text-center"
          gutterBottom
        >
          Welcome Back 🌱
        </Typography>

        <Typography variant="body2" className="mb-6 text-gray-600 text-center">
          Log in to your <strong>SoilX</strong> account to continue.
        </Typography>

        {/* Login Form */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="flex flex-col items-center space-y-5 w-full max-w-sm"
        >
          <TextField
            fullWidth
            label="Email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            variant="outlined"
            type="email"
            required
          />

          <TextField
            fullWidth
            label="Password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            variant="outlined"
            type="password"
            required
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
            {loading ? "Logging in..." : "Login"}
          </Button>

          <Typography variant="body2" className="text-gray-600 text-sm mt-3">
            Don’t have an account?{" "}
            <Link to="/" className="text-green-700 font-semibold hover:underline">
              Sign Up
            </Link>
          </Typography>
        </form>
      </div>

      {/* Right Section */}
      <div
        ref={rightRef}
        className="hidden md:flex w-1/2 items-center justify-center bg-gradient-to-br from-green-800 via-green-700 to-green-600 text-white"
      >
        <div className="text-center space-y-3 px-6">
          <h1 className="text-5xl font-extrabold tracking-wide">
            Soil<span className="text-lime-300">X</span>
          </h1>
          <p className="text-lg opacity-90">Smart AI Assistant for Modern Farming 🌾</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
