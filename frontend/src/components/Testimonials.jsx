import React from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Amit Sharma",
    role: "Final Year Student",
    feedback:
      "Cloud Krishna guided me step by step and helped me crack interviews with confidence.",
  },
  {
    name: "Priya Verma",
    role: "Computer Science Graduate",
    feedback:
      "The mentorship and mock interviews completely changed the way I prepared for placements.",
  },
  {
    name: "Rahul Singh",
    role: "Engineering Student",
    feedback:
      "Resume reviews and personalized guidance made my profile stand out to recruiters.",
  },
];

function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative py-28 px-6 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="max-w-7xl mx-auto text-center">

        {/* Section Header */}
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
          What Our Students Say
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-16">
          Real stories from students who trusted Cloud Krishna for their career journey.
        </p>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-10">

          {testimonials.map((item, index) => (
            <div
              key={index}
              className="group relative bg-white/70 backdrop-blur-xl
                         border border-gray-200 rounded-3xl p-8
                         shadow-md hover:shadow-2xl
                         hover:-translate-y-3 transition duration-300"
            >
              {/* Top Quote Icon */}
              <div className="absolute -top-6 left-1/2 -translate-x-1/2
                              bg-primary text-white p-3 rounded-full shadow-lg">
                <Quote size={18} />
              </div>

              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6 mt-4 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>

              {/* Feedback */}
              <p className="text-gray-700 italic mb-6">
                “{item.feedback}”
              </p>

              {/* User Info */}
              <div className="flex items-center justify-center gap-4 mt-6">
                {/* Avatar */}
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary
                                flex items-center justify-center font-bold">
                  {item.name.charAt(0)}
                </div>

                <div className="text-left">
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-gray-500">{item.role}</p>
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Testimonials;
