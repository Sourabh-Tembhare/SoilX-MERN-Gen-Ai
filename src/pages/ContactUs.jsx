import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Footer from "../components/common/Footer";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const ContactUs = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Refs for animations
  const heroRef = useRef(null);
  const formRef = useRef(null);
  const infoRef = useRef(null);

  useGSAP(() => {
    // Hero animation
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(heroRef.current, { y: 80, opacity: 0, duration: 1.2 })
      .from(".contact-image", { scale: 0.8, opacity: 0, duration: 1 }, "-=0.5");

    // Form animation
    gsap.fromTo(".form-element", 
      { x: -50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        scrollTrigger: {
          trigger: formRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Info animation
    gsap.fromTo(".info-card", 
      { x: 50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        scrollTrigger: {
          trigger: infoRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      alert("Thank you for your message! We'll get back to you within 24 hours.");
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
    }, 2000);
  };

  // Contact methods
  const contactMethods = [
    {
      icon: "📧",
      title: "Email Us",
      description: "Send us an email anytime",
      details: "hello@soilx.com",
      action: "mailto:hello@soilx.com"
    },
    {
      icon: "📞",
      title: "Call Us",
      description: "Mon to Fri from 9am to 6pm",
      details: "+91 98765 43210",
      action: "tel:+919876543210"
    },
    {
      icon: "💬",
      title: "Chat with AI",
      description: "Instant answers 24/7",
      details: "SoilX AI Assistant",
      action: "/chat"
    },
    {
      icon: "📍",
      title: "Visit Office",
      description: "Come say hello at our office",
      details: "Bangalore, India",
      action: "https://maps.google.com"
    }
  ];

  // FAQ items
  const faqItems = [
    {
      question: "How quickly do you respond to inquiries?",
      answer: "We typically respond within 2-4 hours during business hours, and within 24 hours maximum."
    },
    {
      question: "Do you offer support for existing customers?",
      answer: "Yes! Existing customers get priority support through our dedicated customer success team."
    },
    {
      question: "Can I schedule a demo of SoilX features?",
      answer: "Absolutely! Use the form above to request a personalized demo with our product experts."
    },
    {
      question: "Do you have documentation available?",
      answer: "Yes, we have comprehensive documentation and video tutorials for all features."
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
                className="text-gray-300 hover:text-green-400 transition-colors px-3 py-2 rounded-lg hover:bg-gray-800"
              >
                Features
              </button>
              <button
                onClick={() => navigate('/contact')}
                className="text-green-400 px-3 py-2 rounded-lg bg-gray-800"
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
      <section ref={heroRef} className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
              <span className="block">Get in</span>
              <span className="block text-green-400">Touch</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              Have questions about SoilX? We're here to help. Reach out to our team and let's discuss how we can transform your farming.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section ref={infoRef} className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, index) => (
              <div
                key={index}
                className="info-card bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 text-center transition-all duration-300 hover:border-green-400 hover:translate-y-[-5px] cursor-pointer"
                onClick={() => method.action.startsWith('/') ? navigate(method.action) : window.open(method.action, '_blank')}
              >
                <div className="text-4xl mb-4">{method.icon}</div>
                <h3 className="text-green-400 text-lg font-bold mb-2">{method.title}</h3>
                <p className="text-gray-400 text-sm mb-3">{method.description}</p>
                <p className="text-white font-semibold">{method.details}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-12 md:py-20 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div ref={formRef}>
              <h2 className="text-3xl font-bold text-green-400 mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="form-element">
                  <label htmlFor="name" className="block text-gray-300 mb-2">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400 transition-colors"
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="form-element">
                  <label htmlFor="email" className="block text-gray-300 mb-2">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400 transition-colors"
                    placeholder="Enter your email"
                  />
                </div>

                <div className="form-element">
                  <label htmlFor="subject" className="block text-gray-300 mb-2">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400 transition-colors"
                    placeholder="What is this regarding?"
                  />
                </div>

                <div className="form-element">
                  <label htmlFor="message" className="block text-gray-300 mb-2">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows="6"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400 transition-colors resize-none"
                    placeholder="Tell us how we can help you..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`form-element w-full py-4 rounded-lg font-bold text-lg transition-all duration-300 ${
                    isSubmitting
                      ? "bg-gray-600 cursor-not-allowed"
                      : "bg-green-400 hover:bg-blue-400 hover:translate-y-[-2px] shadow-lg hover:shadow-green-400/25"
                  } text-gray-900`}
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-5 h-5 border-2 border-gray-900 border-t-transparent rounded-full animate-spin"></div>
                      <span>Sending...</span>
                    </div>
                  ) : (
                    "Send Message"
                  )}
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-green-400 mb-6">Get in Touch</h2>
              
              <div className="space-y-6 mb-8">
                <div className="flex items-start space-x-4">
                  <div className="text-2xl mt-1">🏢</div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Our Office</h3>
                    <p className="text-gray-300">Tech Park, Whitefield</p>
                    <p className="text-gray-300">Bangalore, Karnataka 560066</p>
                    <p className="text-gray-300">India</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="text-2xl mt-1">🕒</div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Business Hours</h3>
                    <p className="text-gray-300">Monday - Friday: 9:00 AM - 6:00 PM</p>
                    <p className="text-gray-300">Saturday: 10:00 AM - 2:00 PM</p>
                    <p className="text-gray-300">Sunday: Closed</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="text-2xl mt-1">🌐</div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Connect With Us</h3>
                    <div className="flex space-x-4 mt-2">
                      <button className="text-gray-400 hover:text-green-400 transition-colors">
                        <span className="text-xl">📘</span>
                      </button>
                      <button className="text-gray-400 hover:text-green-400 transition-colors">
                        <span className="text-xl">🐦</span>
                      </button>
                      <button className="text-gray-400 hover:text-green-400 transition-colors">
                        <span className="text-xl">💼</span>
                      </button>
                      <button className="text-gray-400 hover:text-green-400 transition-colors">
                        <span className="text-xl">📷</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* FAQ Section */}
              <div>
                <h3 className="text-xl font-bold text-white mb-4">Frequently Asked Questions</h3>
                <div className="space-y-4">
                  {faqItems.map((faq, index) => (
                    <div key={index} className="border-l-2 border-green-400 pl-4">
                      <h4 className="text-white font-semibold mb-1">{faq.question}</h4>
                      <p className="text-gray-400 text-sm">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-gray-800/50 to-green-400/10 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-white to-green-400 bg-clip-text text-transparent">
              Ready to Get Started?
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
                onClick={() => navigate('/features')}
                className="border border-gray-400 text-gray-300 px-8 py-4 rounded-lg text-lg hover:bg-gray-800 hover:border-green-400 hover:text-green-400 transition-all duration-300"
              >
                View Features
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

export default ContactUs;