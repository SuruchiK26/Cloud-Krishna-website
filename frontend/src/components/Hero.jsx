import React from "react";
import { GraduationCap, ArrowRight } from "lucide-react";

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-primary to-blue-900 text-white min-h-screen flex items-center px-6">

      {/* BUBBLE BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-24 left-20 w-40 h-40 bg-white/10 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute top-1/3 right-24 w-56 h-56 bg-white/10 rounded-full blur-3xl animate-float-slower"></div>
        <div className="absolute bottom-32 left-1/3 w-32 h-32 bg-white/15 rounded-full blur-2xl animate-float-slow"></div>
      </div>

      {/* CONTENT */}
      <div className="relative max-w-5xl mx-auto flex flex-col items-center text-center">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/15 px-5 py-2 rounded-full font-medium mb-6">
          <GraduationCap size={18} />
          <span>Your Career, Our Mission</span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
          Get Expert Placement Guidance
        </h1>

        {/* Subheading */}
        <p className="text-lg text-white/90 mb-10 max-w-2xl">
          Connect with us and get the right direction to build and grow{" "}
          <span className="font-semibold text-white">your career</span>.
        </p>

        {/* CTA */}
        <a
          href="#join"
          className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-full
                     font-semibold shadow-lg hover:bg-gray-100 hover:scale-105 transition"
        >
          Join Cloud Krishna
          <ArrowRight size={18} />
        </a>

        {/* Scroll Hint */}
        <div className="mt-12 text-white/70 animate-bounce">
          ↓ Scroll to explore
        </div>

      </div>
    </section>
  );
}

export default Hero;
