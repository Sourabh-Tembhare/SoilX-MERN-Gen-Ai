import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Footer from "../components/common/Footer";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const Features = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("all");
  
  // Refs for animations
  const heroRef = useRef(null);
  const featuresRef = useRef(null);
  const demoRef = useRef(null);
  const pricingRef = useRef(null);
  const cardsRef = useRef([]);

  useGSAP(() => {
    // Hero animation
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(heroRef.current, { y: 80, opacity: 0, duration: 1.2 })
      .from(".hero-image", { scale: 0.8, opacity: 0, duration: 1, rotateY: 10 }, "-=0.5");

    // Features animation
    gsap.fromTo(".feature-card", 
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.15,
        scrollTrigger: {
          trigger: featuresRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Demo animation
    gsap.fromTo(".demo-section", 
      { x: -100, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          trigger: demoRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Pricing animation
    gsap.fromTo(".pricing-card", 
      { scale: 0.8, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: pricingRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

  }, []);

  // Feature categories
  const categories = [
    { id: "all", name: "All Features" },
    { id: "ai", name: "AI Intelligence" },
    { id: "monitoring", name: "Monitoring" },
    { id: "analytics", name: "Analytics" },
    { id: "automation", name: "Automation" }
  ];

  // All features data
  const allFeatures = [
    {
      id: 1,
      category: "ai",
      icon: "🌾",
      title: "AI Crop Recommendations",
      description: "Get personalized crop suggestions based on soil analysis, weather patterns, and market trends using advanced machine learning algorithms.",
      fullDescription: "Our AI analyzes over 50 data points including soil composition, historical yield data, local climate patterns, and real-time market prices to recommend the most profitable crops for your specific conditions. The system continuously learns and improves its recommendations based on outcomes.",
      benefits: [
        "Increased yield by 40% on average",
        "Reduced crop failure risk by 75%",
        "Optimized for local market demand",
        "Sustainable crop rotation planning"
      ],
      image: "https://images.unsplash.com/photo-1511735643442-503bb3bd348a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y3JvcHxlbnwwfHwwfHx8MA%3D%3D&fm=jpg&q=60&w=3000",
      status: "popular"
    },
    {
      id: 2,
      category: "monitoring",
      icon: "🌤️",
      title: "Smart Weather Monitoring",
      description: "Real-time weather tracking with predictive analytics for storm alerts, frost warnings, and optimal planting windows.",
      fullDescription: "Get hyper-local weather forecasts and alerts specifically tailored for agricultural needs. Our system monitors micro-climate conditions and provides early warnings for frost, hail, storms, and drought conditions up to 14 days in advance.",
      benefits: [
        "96% accurate weather predictions",
        "Early storm warnings (2+ hours advance)",
        "Frost damage prevention alerts",
        "Optimal irrigation timing"
      ],
      image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      status: "popular"
    },
    {
      id: 3,
      category: "ai",
      icon: "🧠",
      title: "24/7 AI Farming Assistant",
      description: "Instant answers to farming questions with expert knowledge in pest control, irrigation, and crop management.",
      fullDescription: "Our AI assistant has been trained on millions of agricultural documents, research papers, and expert knowledge. It can identify pests from photos, recommend treatments, provide irrigation schedules, and answer complex farming questions in multiple languages.",
      benefits: [
        "Instant response to queries",
        "Multi-language support",
        "Pest identification from images",
        "Expert-level knowledge base"
      ],
      image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      status: "new"
    },
    {
      id: 4,
      category: "automation",
      icon: "💧",
      title: "Smart Irrigation Control",
      description: "AI-driven irrigation schedules that optimize water usage while maintaining perfect soil moisture levels.",
      fullDescription: "Automatically control your irrigation systems based on real-time soil moisture data, weather forecasts, and crop water requirements. Save up to 50% on water costs while ensuring your crops get exactly the right amount of water at the right time.",
      benefits: [
        "50% water cost reduction",
        "Automated scheduling",
        "Soil moisture optimization",
        "Remote control capability"
      ],
      image: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      status: "popular"
    },
    {
      id: 5,
      category: "ai",
      icon: "🐛",
      title: "Pest & Disease Detection",
      description: "Upload crop photos for instant AI identification of pests and diseases with treatment recommendations.",
      fullDescription: "Simply take a photo of affected crops and our AI will instantly identify over 500 common pests and diseases. Get detailed treatment plans, preventive measures, and organic solution options to protect your yield.",
      benefits: [
        "Identify 500+ pests & diseases",
        "95% detection accuracy",
        "Organic treatment options",
        "Early detection alerts"
      ],
      image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      status: "new"
    },
    {
      id: 6,
      category: "analytics",
      icon: "📊",
      title: "Yield Prediction Analytics",
      description: "Accurate yield forecasts based on multiple data points for better harvest planning and marketing.",
      fullDescription: "Our predictive analytics engine combines satellite imagery, weather data, soil conditions, and historical patterns to provide accurate yield predictions. Plan your harvest, storage, and marketing strategies with confidence.",
      benefits: [
        "90% prediction accuracy",
        "Harvest planning optimization",
        "Market strategy insights",
        "Resource allocation guidance"
      ],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      status: "popular"
    },
    {
      id: 7,
      category: "monitoring",
      icon: "📱",
      title: "Crop Health Monitoring",
      description: "Satellite and drone-based monitoring of crop health with NDVI analysis and growth tracking.",
      fullDescription: "Monitor your entire farm's health from space using satellite imagery and drone data. Get detailed NDVI (Normalized Difference Vegetation Index) analysis, growth stage tracking, and health alerts before issues become visible to the naked eye.",
      benefits: [
        "Whole farm health overview",
        "Early problem detection",
        "Growth stage tracking",
        "Yield potential analysis"
      ],
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNeDG8I0AIPIqmEOpebWBpBrMaAuniwYsrRw&s",
      status: "popular"
    },
    {
      id: 8,
      category: "automation",
      icon: "🤖",
      title: "Automated Task Scheduling",
      description: "AI-powered scheduling of farming activities from planting to harvest with optimal timing.",
      fullDescription: "Never miss critical farming activities with our intelligent task scheduler. The system automatically plans planting, fertilization, irrigation, and harvest activities based on optimal conditions and resource availability.",
      benefits: [
        "Never miss critical activities",
        "Optimal timing for operations",
        "Labor resource optimization",
        "Equipment scheduling"
      ],
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      status: "new"
    },
    {
      id: 9,
      category: "analytics",
      icon: "💰",
      title: "Profitability Analysis",
      description: "Comprehensive cost-benefit analysis and profitability forecasting for different crop choices.",
      fullDescription: "Make informed financial decisions with detailed profitability analysis. Compare different crop options, input costs, market prices, and risk factors to maximize your farm's profitability and sustainability.",
      benefits: [
        "Cost-benefit analysis",
        "ROI forecasting",
        "Risk assessment",
        "Market trend analysis"
      ],
      image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      status: "popular"
    }
  ];

  // Filter features based on active category
  const filteredFeatures = activeCategory === "all" 
    ? allFeatures 
    : allFeatures.filter(feature => feature.category === activeCategory);

  // Pricing plans
  const pricingPlans = [
    {
      name: "Starter",
      price: "Free",
      period: "forever",
      description: "Perfect for small farms getting started with AI",
      features: [
        "Basic crop recommendations",
        "Weather monitoring",
        "AI assistant (5 queries/day)",
        "Community support",
        "1 farm profile"
      ],
      buttonText: "Get Started Free",
      popular: false
    },
    {
      name: "Professional",
      price: "₹999",
      period: "/month",
      description: "Ideal for serious farmers wanting full AI benefits",
      features: [
        "All crop recommendations",
        "Advanced weather analytics",
        "Unlimited AI assistant",
        "Priority support",
        "Up to 5 farm profiles",
        "Pest detection",
        "Yield predictions"
      ],
      buttonText: "Start 14-Day Trial",
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For large farms and agricultural businesses",
      features: [
        "All Professional features",
        "Custom AI models",
        "API access",
        "Dedicated account manager",
        "Unlimited farm profiles",
        "Advanced analytics",
        "White-label options"
      ],
      buttonText: "Contact Sales",
      popular: false
    }
  ];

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

            {/* Navigation */}
            <div className="hidden md:flex items-center space-x-4">
              <button
                onClick={() => navigate('/')}
                className="text-gray-300 hover:text-green-400 transition-colors px-3 py-2 rounded-lg hover:bg-gray-800"
              >
                Home
              </button>
              <button
                onClick={() => navigate('/about')}
                className="text-gray-300 hover:text-green-400 transition-colors px-3 py-2 rounded-lg hover:bg-gray-800"
              >
                About Us
              </button>
              <button
                onClick={() => navigate('/features')}
                className="text-green-400 px-3 py-2 rounded-lg bg-gray-800"
              >
                Features
              </button>
              <button
                onClick={() => navigate('/contact')}
                className="text-gray-300 hover:text-green-400 transition-colors px-3 py-2 rounded-lg hover:bg-gray-800"
              >
                Contact
              </button>
            </div>

            {/* AI Chat Button */}
            <button
              onClick={() => navigate('/chat')}
              className="bg-green-400 text-gray-900 px-4 py-2 rounded-lg font-bold hover:bg-blue-400 transition-all duration-300 hover:translate-y-[-2px] shadow-lg hover:shadow-green-400/25 flex items-center space-x-2"
            >
              <span>🤖</span>
              <span className="hidden sm:inline">AI Chat</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Add padding for fixed navbar */}
      <div className="h-16"></div>

      {/* Hero Section */}
      <section ref={heroRef} className="py-16 md:py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Hero Content */}
            <div className="lg:w-1/2 text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
                <span className="block">Powerful</span>
                <span className="block text-green-400">AI Features</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
                Discover how SoilX's advanced artificial intelligence transforms traditional farming 
                into smart, data-driven agriculture with proven results.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button
                  onClick={() => navigate('/chat')}
                  className="bg-green-400 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-400 transition-all duration-300 hover:translate-y-[-2px] shadow-lg hover:shadow-green-400/25"
                >
                  Try All Features Free
                </button>
              
              </div>
            </div>

            {/* Hero Image */}
            <div className="lg:w-1/2">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-600 hero-image">
                <img
                  src="https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                  alt="SoilX AI Features"
                  className="w-full h-64 sm:h-80 md:h-96 object-cover brightness-90 contrast-110"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-black/80 backdrop-blur-sm p-6 border-t border-gray-600">
                  <h3 className="text-green-400 text-xl font-semibold mb-2">9 Powerful Features</h3>
                  <p className="text-gray-300">AI-powered tools that increase yields and reduce costs</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  activeCategory === category.id
                    ? "bg-green-400 text-gray-900 shadow-lg shadow-green-400/25"
                    : "bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section ref={featuresRef} className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredFeatures.map((feature, index) => (
              <div
                key={feature.id}
                ref={el => cardsRef.current[index] = el}
                className="feature-card bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl overflow-hidden transition-all duration-300 hover:border-green-400 hover:translate-y-[-8px] hover:shadow-2xl hover:shadow-green-400/20 flex flex-col h-full"
              >
                {/* Status Badge */}
                {feature.status && (
                  <div className="absolute top-4 right-4 z-10">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      feature.status === "popular" 
                        ? "bg-yellow-400 text-gray-900" 
                        : "bg-blue-400 text-white"
                    }`}>
                      {feature.status === "popular" ? "🔥 Popular" : "🆕 New"}
                    </span>
                  </div>
                )}

                <div className="h-48 relative overflow-hidden">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover brightness-90 contrast-110"
                  />
                  <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-sm rounded-lg p-3 border border-gray-600">
                    <span className="text-2xl">{feature.icon}</span>
                  </div>
                </div>
                
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-green-400 text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-gray-300 mb-4 flex-1 leading-relaxed">{feature.description}</p>
                  
                  <div className="space-y-2 mb-4">
                    {feature.benefits.slice(0, 2).map((benefit, benefitIndex) => (
                      <div key={benefitIndex} className="flex items-center text-sm text-gray-300">
                        <span className="text-green-400 mr-2">✓</span>
                        {benefit}
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => navigate('/chat')}
                    className="border border-green-400 text-green-400 px-4 py-2 rounded-lg hover:bg-green-400 hover:text-gray-900 transition-colors self-start mt-auto"
                  >
                    Try Feature
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredFeatures.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-gray-300 mb-2">No features found</h3>
              <p className="text-gray-400">Try selecting a different category</p>
            </div>
          )}
        </div>
      </section>

      {/* Demo Section */}
      <section ref={demoRef} className="py-16 md:py-20 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="demo-section bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 md:p-12">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="lg:w-1/2">
                <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-white to-green-400 bg-clip-text text-transparent">
                  See SoilX in Action
                </h2>
                <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                  Watch how our AI transforms complex farming decisions into simple, actionable insights. 
                  From crop selection to harvest planning, see the power of artificial intelligence in agriculture.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-center">
                    <span className="text-green-400 text-xl mr-3">🎯</span>
                    <span className="text-gray-300">Real-time decision support</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-green-400 text-xl mr-3">📈</span>
                    <span className="text-gray-300">Proven yield improvements</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-green-400 text-xl mr-3">💰</span>
                    <span className="text-gray-300">Cost reduction guarantees</span>
                  </div>
                </div>
                <button
                  onClick={() => navigate('/chat')}
                  className="bg-green-400 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-400 transition-all duration-300 hover:translate-y-[-2px] shadow-lg hover:shadow-green-400/25"
                >
                  Watch Live Demo
                </button>
              </div>
              
              <div className="lg:w-1/2">
                <div className="relative rounded-xl overflow-hidden border border-gray-600">
                  <img
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    alt="SoilX Dashboard Demo"
                    className="w-full h-64 md:h-80 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end justify-center p-6">
                    <button className="bg-green-400 text-gray-900 px-6 py-3 rounded-lg font-bold hover:bg-green-300 transition-colors flex items-center space-x-2">
                      <span>▶</span>
                      <span>Play Demo Video</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section ref={pricingRef} className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 bg-gradient-to-r from-white to-green-400 bg-clip-text text-transparent">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-gray-300 text-center mb-12 max-w-2xl mx-auto">
            Choose the plan that works best for your farm. All plans include core AI features.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`pricing-card bg-gray-800/50 backdrop-blur-sm border rounded-2xl p-8 transition-all duration-300 hover:translate-y-[-5px] relative ${
                  plan.popular 
                    ? "border-green-400 shadow-2xl shadow-green-400/20" 
                    : "border-gray-700 hover:border-green-400"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-green-400 text-gray-900 px-4 py-1 rounded-full text-sm font-bold">
                      Most Popular
                    </span>
                  </div>
                )}

                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-green-400">{plan.price}</span>
                  {plan.period && <span className="text-gray-400">{plan.period}</span>}
                </div>
                <p className="text-gray-300 mb-6">{plan.description}</p>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-300">
                      <span className="text-green-400 mr-3">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => plan.name === "Enterprise" ? navigate('/contact') : navigate('/chat')}
                  className={`w-full py-3 rounded-lg font-bold transition-all duration-300 ${
                    plan.popular
                      ? "bg-green-400 text-gray-900 hover:bg-blue-400 hover:translate-y-[-2px]"
                      : "border border-green-400 text-green-400 hover:bg-green-400 hover:text-gray-900"
                  }`}
                >
                  {plan.buttonText}
                </button>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <p className="text-gray-400">
              All plans include a 14-day free trial. No credit card required.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-gray-800/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-gray-800/50 to-green-400/10 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-white to-green-400 bg-clip-text text-transparent">
              Ready to Transform Your Farming?
            </h2>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of farmers who have increased their yields and reduced costs with SoilX AI features.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/chat')}
                className="bg-green-400 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-400 transition-all duration-300 hover:translate-y-[-2px] shadow-lg hover:shadow-green-400/25"
              >
                Start Free Trial
              </button>
              <button
                onClick={() => navigate('/contact')}
                className="border border-gray-400 text-gray-300 px-8 py-4 rounded-lg text-lg hover:bg-gray-800 hover:border-green-400 hover:text-green-400 transition-all duration-300"
              >
                Schedule Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
  <Footer/>
    </div>
  );
};

export default Features;