import React from "react";
import {
  Brain,
  Users,
  Mic,
  FileText,
  Briefcase,
  TrendingUp,
} from "lucide-react";

const programs = [
  {
    title: "Personalized Learning",
    desc: "Customized learning paths based on your skills, goals, and career aspirations.",
    icon: <Brain size={28} />,
  },
  {
    title: "Expert Mentorship",
    desc: "Guidance from experienced mentors who understand real industry expectations.",
    icon: <Users size={28} />,
  },
  {
    title: "Mock Interviews",
    desc: "Realistic interview simulations to build confidence and communication skills.",
    icon: <Mic size={28} />,
  },
  {
    title: "Resume Building",
    desc: "Create an industry-ready resume that highlights your strengths effectively.",
    icon: <FileText size={28} />,
  },
  {
    title: "Placement Support",
    desc: "End-to-end support for on-campus and off-campus placement opportunities.",
    icon: <Briefcase size={28} />,
  },
  {
    title: "Skill Development",
    desc: "Enhance technical and soft skills required to succeed in today’s job market.",
    icon: <TrendingUp size={28} />,
  },
];

function Programs() {
  return (
    <section
      id="programs"
      className="relative py-28 px-6 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="max-w-7xl mx-auto text-center">

        {/* Section Header */}
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
          Our Programs & Key Benefits
        </h2>
        <p className="text-gray-600 max-w-3xl mx-auto mb-16">
          Everything you need to prepare, perform, and succeed in your placement journey.
        </p>

        {/* Program Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">

          {programs.map((program, index) => (
            <div
  key={index}
  className="group relative bg-white/70 backdrop-blur-xl
             border border-gray-200 border-t-4 border-t-primary
             rounded-3xl p-8
             shadow-md hover:shadow-2xl
             hover:-translate-y-3 transition duration-300"
>

              {/* Glow Effect */}
              <div
                className="absolute inset-0 rounded-3xl bg-primary/10 opacity-0 
                           group-hover:opacity-100 blur-xl transition"
              ></div>

              {/* Card Content */}
              <div className="relative z-10 flex flex-col items-center text-center">
                <div
                  className="mb-6 w-16 h-16 flex items-center justify-center
                             rounded-full bg-primary/10 text-primary
                             group-hover:bg-primary group-hover:text-white
                             transition"
                >
                  {program.icon}
                </div>

                <h3 className="text-lg font-semibold mb-3">
                  {program.title}
                </h3>

                <p className="text-gray-600 text-sm">
                  {program.desc}
                </p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Programs;
