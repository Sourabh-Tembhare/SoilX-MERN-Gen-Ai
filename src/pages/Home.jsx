import React, { useRef, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Footer from "../components/common/Footer";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { setToken } from "../redux/slices/authSlice";
import { setProfileData } from "../redux/slices/profileSlice";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dispatch = useDispatch();
  
  // Refs for animations
  const heroRef = useRef(null);
  const imageRef = useRef(null);
  const statsRef = useRef(null);
  const featuresRef = useRef(null);
  const processRef = useRef(null);
  const testimonialsRef = useRef(null);
  const ctaRef = useRef(null);
  const cardsRef = useRef([]);

  const handleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (mobileMenuOpen && !event.target.closest('.mobile-menu') && !event.target.closest('.menu-button')) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [mobileMenuOpen]);

  useGSAP(() => {
    // Hero animation
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(heroRef.current, { y: 80, opacity: 0, duration: 1.2 })
      .from(imageRef.current, { scale: 0.8, opacity: 0, duration: 1, rotateY: 10 }, "-=0.5")
      .from(statsRef.current?.children || [], { 
        y: 50, 
        opacity: 0, 
        duration: 0.8, 
        stagger: 0.15 
      }, "-=0.3");

    // Features animation with ScrollTrigger
    cardsRef.current.forEach((card, index) => {
      if (card) {
        gsap.fromTo(card, 
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              end: "bottom 20%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }
    });

    // Process steps animation
    gsap.fromTo(".process-step", 
      { x: -50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.3,
        scrollTrigger: {
          trigger: processRef.current,
          start: "top 80%",
          end: "bottom 30%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Testimonials animation
    gsap.fromTo(".testimonial-card", 
      { scale: 0.8, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: testimonialsRef.current,
          start: "top 80%",
          end: "bottom 30%",
          toggleActions: "play none none reverse"
        }
      }
    );

  }, []);

  // Navigation items
  const navItems = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Features", path: "/features" },
    { name: "Contact Us", path: "/contact" }
  ];

  // Stats data
  const stats = [
    { number: "50K+", label: "Farmers Empowered", icon: "👨‍🌾" },
    { number: "95%", label: "Success Rate", icon: "📈" },
    { number: "24/7", label: "AI Support", icon: "🤖" },
    { number: "150+", label: "Crop Varieties", icon: "🌾" },
    { number: "40%", label: "Yield Increase", icon: "🚀" },
    { number: "30%", label: "Cost Reduction", icon: "💰" }
  ];

  // Features data
  const features = [
    {
      icon: "🌾",
      title: "AI-Powered Crop Recommendations",
      description: "Our advanced machine learning algorithms analyze soil composition, weather patterns, historical data, and market trends to recommend the most profitable and sustainable crops for your specific conditions.",
      image: "https://images.unsplash.com/photo-1586771107445-d3ca888129ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      benefits: ["Soil analysis", "Weather adaptation", "Market insights", "Sustainability scoring"]
    },
    {
      icon: "🌤️",
      title: "Intelligent Weather Monitoring",
      description: "Real-time weather tracking with predictive analytics. Receive storm alerts, frost warnings, and optimal planting windows tailored to your exact location and crop types.",
      image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      benefits: ["Real-time alerts", "Micro-climate analysis", "Risk mitigation", "Seasonal planning"]
    },
    {
      icon: "🧠",
      title: "24/7 AI Farming Assistant",
      description: "Get instant answers to all your farming questions. From pest identification to irrigation scheduling, our AI assistant provides expert guidance whenever you need it.",
      image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      benefits: ["Instant responses", "Expert knowledge", "Multi-language support", "Context-aware help"]
    },
    {
      icon: "💧",
      title: "Smart Irrigation Management",
      description: "Optimize water usage with AI-driven irrigation schedules. Save up to 50% on water costs while maintaining optimal soil moisture levels for your crops.",
      image: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      benefits: ["Water conservation", "Cost reduction", "Automated scheduling", "Soil monitoring"]
    },
    {
      icon: "🐛",
      title: "Pest & Disease Detection",
      description: "Upload photos of your crops and get instant identification of pests and diseases with recommended treatment plans and preventive measures.",
      image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      benefits: ["Image recognition", "Early detection", "Treatment plans", "Prevention tips"]
    },
    {
      icon: "📊",
      title: "Yield Prediction Analytics",
      description: "Accurate yield predictions based on multiple data points. Plan your harvest, storage, and marketing strategies with confidence.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      benefits: ["Accurate forecasts", "Market planning", "Resource allocation", "Profit optimization"]
    }
  ];

  // Process steps
  const processSteps = [
    {
      step: "01",
      title: "Sign Up & Setup",
      description: "Create your account and set up your farm profile with basic information about your land and goals.",
      image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      step: "02",
      title: "Soil & Environment Analysis",
      description: "Our AI analyzes your soil data, climate conditions, and local market trends.",
      image: "https://images.unsplash.com/photo-1586771107445-d3ca888129ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      step: "03",
      title: "Get AI Recommendations",
      description: "Receive personalized crop suggestions, planting schedules, and management tips.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      step: "04",
      title: "Implement & Monitor",
      description: "Execute the plan with ongoing AI support and real-time monitoring.",
      image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
  ];

  // Testimonials
  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "Organic Farmer, Punjab",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      content: "SoilX increased our crop yield by 40% while reducing water usage by 30%. The AI insights are incredibly accurate and easy to implement."
    },
    {
      name: "Priya Sharma",
      role: "Farm Manager, Maharashtra",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      content: "The pest detection feature saved our entire tomato crop. Early warning and treatment recommendations were spot on!"
    },
    {
      name: "Amit Patel",
      role: "Agricultural Entrepreneur, Gujarat",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      content: "SoilX's market insights helped us switch to more profitable crops. Our revenue increased by 60% in the first season."
    }
  ];

  const logoutHandler = ()=>{
    dispatch(setToken(null));
    dispatch(setProfileData(null));
    toast.error("Logout successfully");

  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 text-white overflow-hidden">
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/90 backdrop-blur-lg border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand Name */}
            <div 
              className="text-2xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent cursor-pointer"
              onClick={() => navigate('/')}
            >
              SoilX
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-4 flex-1 justify-center">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => navigate(item.path)}
                  className="text-gray-300 hover:text-green-400 transition-all duration-300 hover:translate-y-[-2px] px-3 py-2 rounded-lg hover:bg-gray-800"
                >
                  {item.name}
                </button>
              ))}
            </div>

            {/* AI Chat Bot Button & Actions */}
            <div className="flex items-center space-x-3 ml-auto">
              <button
                onClick={logoutHandler}
                className="hidden sm:block border border-gray-400 text-gray-300 px-4 py-2 rounded-lg hover:bg-green-400 hover:border-green-400 hover:text-gray-900 transition-all duration-300"
              >
                Logout
              </button>
              <button
                onClick={() => navigate('/chat')}
                className="bg-green-400 text-gray-900 px-4 py-2 rounded-lg font-bold hover:bg-blue-400 transition-all duration-300 hover:translate-y-[-2px] shadow-lg hover:shadow-green-400/25 flex items-center space-x-2"
              >
                <span>🤖</span>
                <span className="hidden sm:inline">AI Chat</span>
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={handleMobileMenu}
                className="md:hidden text-gray-300 p-2 rounded-lg hover:bg-gray-800 menu-button"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed top-0 right-0 z-50 w-64 h-full bg-gray-900 border-l border-gray-700 mobile-menu">
          <div className="p-4 border-b border-gray-700 flex justify-between items-center">
            <div className="text-lg font-bold text-green-400">SoilX Menu</div>
            <button onClick={handleMobileMenu} className="text-gray-300 p-1 rounded hover:bg-gray-800">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="p-2">
            {navItems.map((item) => (
              <div
                key={item.name}
                onClick={() => {
                  navigate(item.path);
                  handleMobileMenu();
                }}
                className="p-3 rounded-lg mb-1 hover:bg-green-400/10 hover:text-green-400 cursor-pointer transition-colors"
              >
                {item.name}
              </div>
            ))}
            <div
              onClick={() => {
                navigate('/chat');
                handleMobileMenu();
              }}
              className="p-3 rounded-lg mt-2 bg-green-400 text-gray-900 font-bold cursor-pointer hover:bg-green-300 transition-colors flex items-center space-x-2"
            >
              <span>🤖</span>
              <span>AI Chat Bot</span>
            </div>
             <button
                onClick={logoutHandler}
                className="  border border-gray-400 text-gray-300 px-4 py-2 rounded-lg hover:bg-green-400 hover:border-green-400 hover:text-gray-900 transition-all duration-300
                w-full mt-2"
              >
                Logout
              </button>
          </div>
        </div>
      )}

      {/* Add padding for fixed navbar */}
      <div className="h-16"></div>

      {/* Hero Section */}
      <section className="py-8 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            {/* Hero Content */}
            <div ref={heroRef} className="lg:w-1/2 text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
                <span className="block">Revolutionize</span>
                <span className="block text-green-400">Your Farming</span>
                <span className="block">with AI</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed">
                SoilX combines cutting-edge artificial intelligence with agricultural expertise 
                to help you maximize yield, reduce costs, and farm sustainably.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button
                  onClick={() => navigate('/chat')}
                  className="bg-green-400 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-400 transition-all duration-300 hover:translate-y-[-2px] shadow-lg hover:shadow-green-400/25"
                >
                  🚀 Start Free Trial
                </button>
                <button
                  onClick={() => navigate('/about')}
                  className="border border-gray-400 text-gray-300 px-8 py-4 rounded-lg text-lg hover:bg-gray-800 hover:border-green-400 hover:text-green-400 transition-all duration-300"
                >
                  Learn More
                </button>
              </div>
            </div>

            {/* Hero Image */}
            <div ref={imageRef} className="lg:w-1/2">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-600">
                <img
                  src="https://images.unsplash.com/photo-1586771107445-d3ca888129ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                  alt="Smart Farming with AI"
                  className="w-full h-64 sm:h-80 md:h-96 lg:h-[500px] object-cover brightness-90 contrast-110"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80';
                  }}
                />
                <div className="absolute bottom-0 left-0 right-0 bg-black/80 backdrop-blur-sm p-6 border-t border-gray-600">
                  <h3 className="text-green-400 text-xl font-semibold mb-2">Real-time AI Analysis</h3>
                  <p className="text-gray-300">Monitoring crop health and soil conditions with precision sensors</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 text-center transition-all duration-300 hover:border-green-400 hover:bg-green-400/10 hover:translate-y-[-5px]"
              >
                <div className="text-3xl mb-3">{stat.icon}</div>
                <div className="text-green-400 text-2xl font-bold mb-2">{stat.number}</div>
                <div className="text-gray-300 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} className="py-12 md:py-20 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-white to-green-400 bg-clip-text text-transparent">
            Powerful AI Features
          </h2>
          <p className="text-lg md:text-xl text-gray-300 text-center mb-12 max-w-2xl mx-auto">
            Transform traditional farming into smart, data-driven agriculture
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                ref={el => cardsRef.current[index] = el}
                className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl overflow-hidden transition-all duration-300 hover:border-green-400 hover:translate-y-[-8px] hover:shadow-2xl hover:shadow-green-400/20 flex flex-col h-full"
              >
                <div className="h-48 relative overflow-hidden">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover brightness-90 contrast-110"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
                    }}
                  />
                  <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-sm rounded-lg p-3 border border-gray-600">
                    <span className="text-2xl">{feature.icon}</span>
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-green-400 text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-gray-300 mb-4 flex-1 leading-relaxed">{feature.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {feature.benefits.map((benefit, benefitIndex) => (
                      <span
                        key={benefitIndex}
                        className="bg-green-400/10 text-green-400 border border-green-400/30 px-3 py-1 rounded-full text-sm"
                      >
                        {benefit}
                      </span>
                    ))}
                  </div>
                  <Link to={"/chat"} className="border border-green-400 text-green-400 px-4 py-2 rounded-lg hover:bg-green-400 hover:text-gray-900 transition-colors self-start">
                    Learn More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section ref={processRef} className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-white to-green-400 bg-clip-text text-transparent">
            How SoilX Works
          </h2>
          <p className="text-lg md:text-xl text-gray-300 text-center mb-12 max-w-2xl mx-auto">
            Simple steps to transform your farming with AI
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {processSteps.map((step, index) => (
              <div key={index} className="process-step">
                <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl overflow-hidden transition-all duration-300 hover:border-green-400 hover:translate-y-[-5px] hover:shadow-xl hover:shadow-green-400/20 h-full">
                  <div className="relative">
                    <img
                      src={step.image}
                      alt={step.title}
                      className="w-full h-48 object-cover brightness-90 contrast-110"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80';
                      }}
                    />
                    <div className="absolute top-4 left-4 bg-green-400 text-gray-900 w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shadow-lg shadow-green-400/40">
                      {step.step}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-green-400 text-xl font-bold mb-3">{step.title}</h3>
                    <p className="text-gray-300 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section ref={testimonialsRef} className="py-12 md:py-20 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-white to-green-400 bg-clip-text text-transparent">
            What Farmers Say
          </h2>
          <p className="text-lg md:text-xl text-gray-300 text-center mb-12 max-w-2xl mx-auto">
            Real stories from farmers who transformed their operations
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 transition-all duration-300 hover:border-green-400 hover:translate-y-[-5px] hover:shadow-xl hover:shadow-green-400/20 h-full">
                  <div className="flex items-center mb-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-green-400 mr-4"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80';
                      }}
                    />
                    <div>
                      <h4 className="font-bold text-white">{testimonial.name}</h4>
                      <p className="text-green-400 text-sm">{testimonial.role}</p>
                    </div>
                  </div>
                  <p className="text-gray-300 italic leading-relaxed">"{testimonial.content}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={ctaRef} className="py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-gray-800/50 to-green-400/10 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-white to-green-400 bg-clip-text text-transparent">
              Ready to Revolutionize Your Farming?
            </h2>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of farmers using SoilX to make data-driven decisions
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/chat')}
                className="bg-green-400 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-400 transition-all duration-300 hover:translate-y-[-2px] shadow-lg hover:shadow-green-400/25 flex items-center justify-center space-x-2"
              >
                <span>🤖</span>
                <span>Start Free Trial</span>
              </button>
              <button
                onClick={() => navigate('/contact')}
                className="border border-gray-400 text-gray-300 px-8 py-4 rounded-lg text-lg hover:bg-gray-800 hover:border-green-400 hover:text-green-400 transition-all duration-300"
              >
                Contact Sales
              </button>
            </div>
            <p className="text-gray-500 mt-6 text-sm">
              No credit card required • 30-day free trial • Cancel anytime
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
    <Footer/>
    </div>
  );
};

export default Home;