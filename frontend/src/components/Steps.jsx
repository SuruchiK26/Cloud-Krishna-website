import React from "react";
import { ClipboardList, Users, TrendingUp } from "lucide-react";

function Steps() {
  return (
    <section id="steps" className="py-28 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto text-center">

        {/* Header */}
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
          How Cloud Krishna Works
        </h2>
        <p className="text-gray-600 mb-16">
          A simple and transparent process designed for your success
        </p>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-10">

          {/* Step 1 */}
          <div className="group bg-white rounded-2xl p-8 shadow
                          hover:-translate-y-2 hover:shadow-xl transition">
            <div className="mx-auto mb-6 w-14 h-14 flex items-center justify-center
                            rounded-full bg-primary/10 text-primary">
              <ClipboardList size={28} />
            </div>
            <h3 className="text-lg font-semibold mb-2">
              Share Your Requirements
            </h3>
            <p className="text-gray-600 text-sm">
              Tell us about your goals, skills, and expectations.
            </p>
          </div>

          {/* Step 2 */}
          <div className="group bg-white rounded-2xl p-8 shadow
                          hover:-translate-y-2 hover:shadow-xl transition">
            <div className="mx-auto mb-6 w-14 h-14 flex items-center justify-center
                            rounded-full bg-primary/10 text-primary">
              <Users size={28} />
            </div>
            <h3 className="text-lg font-semibold mb-2">
              We Review & Connect
            </h3>
            <p className="text-gray-600 text-sm">
              Our mentors analyze your profile and connect with you.
            </p>
          </div>

          {/* Step 3 */}
          <div className="group bg-white rounded-2xl p-8 shadow
                          hover:-translate-y-2 hover:shadow-xl transition">
            <div className="mx-auto mb-6 w-14 h-14 flex items-center justify-center
                            rounded-full bg-primary/10 text-primary">
              <TrendingUp size={28} />
            </div>
            <h3 className="text-lg font-semibold mb-2">
              Get Personalized Guidance
            </h3>
            <p className="text-gray-600 text-sm">
              Receive one-to-one guidance to crack placements confidently.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Steps;
