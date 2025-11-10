import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Footer from "../components/common/Footer";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const About= () => {
  const navigate = useNavigate();
  
  // Refs for animations
  const heroRef = useRef(null);
  const missionRef = useRef(null);
  const teamRef = useRef(null);
  const valuesRef = useRef(null);
  const storyRef = useRef(null);
  const statsRef = useRef(null);

  useGSAP(() => {
    // Hero animation
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(heroRef.current, { y: 80, opacity: 0, duration: 1.2 })
      .from(".hero-image", { scale: 0.8, opacity: 0, duration: 1, rotateY: 10 }, "-=0.5");

    // Mission animation
    gsap.fromTo(".mission-card", 
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.2,
        scrollTrigger: {
          trigger: missionRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Team animation
    gsap.fromTo(".team-member", 
      { scale: 0.8, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        scrollTrigger: {
          trigger: teamRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Values animation
    gsap.fromTo(".value-card", 
      { x: -50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: valuesRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Story animation
    gsap.fromTo(".story-section", 
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          trigger: storyRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Stats animation
    gsap.fromTo(".stat-item", 
      { scale: 0.5, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: {
          trigger: statsRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

  }, []);

  // Team members data
  const teamMembers = [
    {
      name: "Dr. Sarah Chen",
      role: "Chief AI Scientist",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      bio: "PhD in Agricultural AI from Stanford. Former lead researcher at Google AI.",
      expertise: ["Machine Learning", "Crop Science", "Data Analytics"]
    },
    {
      name: "Raj Patel",
      role: "Head of Agriculture",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      bio: "3rd generation farmer with 15 years of agricultural experience.",
      expertise: ["Sustainable Farming", "Soil Management", "Crop Rotation"]
    },
    {
      name: "Maria Rodriguez",
      role: "Product Director",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      bio: "Former Product Lead at FarmLogs. Passionate about farmer-centric design.",
      expertise: ["Product Strategy", "User Experience", "Market Analysis"]
    },
    {
      name: "David Kim",
      role: "CTO & Co-founder",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      bio: "Ex-Google engineer with expertise in scalable AI systems.",
      expertise: ["Cloud Architecture", "AI Systems", "Software Engineering"]
    }
  ];

  // Company values
  const values = [
    {
      icon: "🌱",
      title: "Sustainability First",
      description: "We believe in farming practices that protect our planet for future generations while maximizing today's yields."
    },
    {
      icon: "🤝",
      title: "Farmer Partnership",
      description: "Farmers are at the heart of everything we do. We build tools that solve real problems for real people."
    },
    {
      icon: "🔬",
      title: "Scientific Excellence",
      description: "Every recommendation is backed by rigorous scientific research and real-world validation."
    },
    {
      icon: "🚀",
      title: "Innovation Driven",
      description: "We constantly push the boundaries of what's possible with AI and agricultural technology."
    }
  ];

  // Company milestones
  const milestones = [
    {
      year: "2020",
      title: "Founded",
      description: "SoilX was born from a simple idea: combine cutting-edge AI with agricultural expertise."
    },
    {
      year: "2021",
      title: "First 100 Farmers",
      description: "Onboarded our first 100 farmers and achieved 95% satisfaction rate."
    },
    {
      year: "2022",
      title: "Series A Funding",
      description: "Raised $15M to expand our AI capabilities and reach more farmers."
    },
    {
      year: "2023",
      title: "50K Farmers",
      description: "Reached 50,000 farmers across India with proven yield improvements."
    },
    {
      year: "2024",
      title: "Global Expansion",
      description: "Expanding to Southeast Asia and Africa with localized AI models."
    }
  ];

  // Stats data
  const stats = [
    { number: "50,000+", label: "Farmers Empowered" },
    { number: "40%", label: "Average Yield Increase" },
    { number: "30%", label: "Cost Reduction" },
    { number: "95%", label: "Farmer Satisfaction" },
    { number: "150+", label: "Crop Types Supported" },
    { number: "24/7", label: "AI Support" }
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
                className="text-green-400 px-3 py-2 rounded-lg bg-gray-800"
              >
                About Us
              </button>
              <button
                onClick={() => navigate('/features')}
                className="text-gray-300 hover:text-green-400 transition-colors px-3 py-2 rounded-lg hover:bg-gray-800"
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
                <span className="block">About</span>
                <span className="block text-green-400">SoilX</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
                We're revolutionizing agriculture through artificial intelligence, 
                empowering farmers with data-driven insights for sustainable and profitable farming.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button
                  onClick={() => navigate('/contact')}
                  className="bg-green-400 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-400 transition-all duration-300 hover:translate-y-[-2px] shadow-lg hover:shadow-green-400/25"
                >
                  Join Our Mission
                </button>
                <button
                  onClick={() => navigate('/features')}
                  className="border border-gray-400 text-gray-300 px-8 py-4 rounded-lg text-lg hover:bg-gray-800 hover:border-green-400 hover:text-green-400 transition-all duration-300"
                >
                  Explore Features
                </button>
              </div>
            </div>

            {/* Hero Image */}
            <div className="lg:w-1/2">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-600 hero-image">
                <img
                  src="https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                  alt="SoilX Team"
                  className="w-full h-64 sm:h-80 md:h-96 object-cover brightness-90 contrast-110"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-black/80 backdrop-blur-sm p-6 border-t border-gray-600">
                  <h3 className="text-green-400 text-xl font-semibold mb-2">Our Mission</h3>
                  <p className="text-gray-300">Empowering every farmer with AI-driven agricultural intelligence</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section ref={missionRef} className="py-16 md:py-20 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="mission-card bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 transition-all duration-300 hover:border-green-400 hover:translate-y-[-5px]">
              <div className="text-4xl mb-4">🎯</div>
              <h2 className="text-3xl font-bold text-green-400 mb-4">Our Mission</h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                To democratize access to advanced agricultural technology, making AI-powered farming 
                insights available to every farmer regardless of scale or location.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center text-gray-300">
                  <span className="text-green-400 mr-3">✓</span>
                  Make advanced farming technology accessible to all
                </li>
                <li className="flex items-center text-gray-300">
                  <span className="text-green-400 mr-3">✓</span>
                  Increase global food production sustainably
                </li>
                <li className="flex items-center text-gray-300">
                  <span className="text-green-400 mr-3">✓</span>
                  Empower farmers with real-time, actionable insights
                </li>
              </ul>
            </div>

            {/* Vision */}
            <div className="mission-card bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 transition-all duration-300 hover:border-green-400 hover:translate-y-[-5px]">
              <div className="text-4xl mb-4">🔭</div>
              <h2 className="text-3xl font-bold text-green-400 mb-4">Our Vision</h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                A world where every farming decision is informed by AI, leading to optimal yields, 
                sustainable practices, and prosperous farming communities worldwide.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center text-gray-300">
                  <span className="text-green-400 mr-3">✓</span>
                  AI-powered farming becomes the global standard
                </li>
                <li className="flex items-center text-gray-300">
                  <span className="text-green-400 mr-3">✓</span>
                  Zero hunger through optimized food production
                </li>
                <li className="flex items-center text-gray-300">
                  <span className="text-green-400 mr-3">✓</span>
                  Sustainable agriculture that heals our planet
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-white to-green-400 bg-clip-text text-transparent">
            Our Impact in Numbers
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="stat-item bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 text-center transition-all duration-300 hover:border-green-400 hover:bg-green-400/10"
              >
                <div className="text-green-400 text-2xl md:text-3xl font-bold mb-2">{stat.number}</div>
                <div className="text-gray-300 text-sm md:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section ref={storyRef} className="py-16 md:py-20 bg-gray-800/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 bg-gradient-to-r from-white to-green-400 bg-clip-text text-transparent">
            Our Journey
          </h2>
          <p className="text-lg text-gray-300 text-center mb-12 max-w-2xl mx-auto">
            From a simple idea to transforming agriculture across the globe
          </p>

          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="story-section">
                <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 transition-all duration-300 hover:border-green-400">
                  <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                    <div className="bg-green-400 text-gray-900 px-6 py-3 rounded-lg font-bold text-lg min-w-[100px] text-center">
                      {milestone.year}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-2">{milestone.title}</h3>
                      <p className="text-gray-300 leading-relaxed">{milestone.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section ref={teamRef} className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 bg-gradient-to-r from-white to-green-400 bg-clip-text text-transparent">
            Meet Our Team
          </h2>
          <p className="text-lg text-gray-300 text-center mb-12 max-w-2xl mx-auto">
            Passionate experts from agriculture, AI, and technology working together to transform farming
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="team-member bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 transition-all duration-300 hover:border-green-400 hover:translate-y-[-5px] hover:shadow-xl hover:shadow-green-400/20"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full object-cover border-2 border-green-400 mx-auto mb-4"
                />
                <h3 className="text-xl font-bold text-white text-center mb-2">{member.name}</h3>
                <p className="text-green-400 text-center mb-4">{member.role}</p>
                <p className="text-gray-300 text-sm text-center mb-4 leading-relaxed">{member.bio}</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {member.expertise.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="bg-green-400/10 text-green-400 border border-green-400/30 px-3 py-1 rounded-full text-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section ref={valuesRef} className="py-16 md:py-20 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 bg-gradient-to-r from-white to-green-400 bg-clip-text text-transparent">
            Our Values
          </h2>
          <p className="text-lg text-gray-300 text-center mb-12 max-w-2xl mx-auto">
            The principles that guide everything we do at SoilX
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="value-card bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 transition-all duration-300 hover:border-green-400 hover:translate-y-[-5px]"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-2xl font-bold text-green-400 mb-4">{value.title}</h3>
                <p className="text-gray-300 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-gray-800/50 to-green-400/10 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-white to-green-400 bg-clip-text text-transparent">
              Ready to Join the Agricultural Revolution?
            </h2>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of farmers who are already transforming their operations with SoilX AI.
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
                Contact Our Team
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

export default About;