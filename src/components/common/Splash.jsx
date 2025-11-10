import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const Splash = ({ onFinish }) => {
  const splashRef = useRef(null);
  const logoRef = useRef(null);
  const taglineRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from(logoRef.current, {
      opacity: 0,
      scale: 0.6,
      y: 50,
      duration: 1,
    })
      .from(
        taglineRef.current,
        {
          opacity: 0,
          y: 30,
          duration: 0.8,
        },
        "-=0.3"
      );

    return () => tl.kill();
  }, []);

  return (
    <div
      ref={splashRef}
      className="fixed inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-green-800 via-green-700 to-green-600 text-white z-50 px-4 text-center"
    >
      {/* Logo */}
      <h1
        ref={logoRef}
        className="font-extrabold tracking-wide 
                   text-5xl sm:text-6xl md:text-7xl lg:text-8xl"
      >
        Soil<span className="text-lime-300">X</span>
      </h1>

      {/* Tagline */}
      <p
        ref={taglineRef}
        className="mt-3 opacity-80 text-base sm:text-lg md:text-xl lg:text-2xl max-w-[90%] sm:max-w-[80%] md:max-w-[60%]"
      >
        Smart AI Assistant for Modern Farming 🌾
      </p>
    </div>
  );
};

export default Splash;
