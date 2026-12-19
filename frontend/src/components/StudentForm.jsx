import React, { useState } from "react";
import api from "../services/api";

function StudentForm() {

  const interestOptions = [
  "Web Development",
  "Frontend Development",
  "Backend Development",
  "Full Stack Development",
  "Mobile App Development",
  "Android Development",
  "iOS Development",
  "UI / UX Design",
  "Data Analytics",
  "Data Science",
  "Machine Learning",
  "Artificial Intelligence",
  "Cloud Computing",
  "DevOps",
  "Cyber Security",
  "Blockchain",
  "Software Testing / QA",
  "Automation Testing",
  "Product Management",
  "Business Analytics",
];

const courseOptions = [
  "B.Tech / B.E",
  "BCA",
  "MCA",
  "B.Sc Computer Science",
  "M.Sc Computer Science",
  "B.Sc IT",
  "B.Com",
  "M.Com",
  "BBA",
  "MBA",
  "Diploma in Computer Engineering",
  "Diploma in IT",
  "Polytechnic",
  "BA",
  "MA",
  "B.Pharm",
  "M.Pharm",
  "B.Arch",
  "Other",
];

const collegeOptions = [
  "NIT Raipur (Raipur)",
  "Government Engineering College Raipur (Raipur)",
  "Pt. Ravishankar Shukla University (Raipur)",
  "Rungta College of Engineering & Technology (Bhilai)",
  "Rungta College of Engineering & Technology (Raipur)",
  "Bhilai Institute of Technology, Durg (Durg)",
  "Shri Shankaracharya Engineering College (Bhilai)",
  "Chhattisgarh Swami Vivekanand Technical University (Bhilai)",
  "Columbia Institute of Engineering (Raipur)",
  "ITM University (Raipur)",
  "Guru Ghasidas Vishwavidyalaya (Bilaspur)",
  "Government Engineering College Bilaspur (Bilaspur)",
  "Government Engineering College Korba (Korba)",
  "Kalinga University (Raipur)",
  "Amity University (Raipur)",
  "MATS University (Raipur)",
  "ICFAI University (Raipur)",
  "OP Jindal University (Raigarh)",
  "Other",
];



  const [customCollege, setCustomCollege] = useState("");

  const [form, setForm] = useState({
  name: "",
  email: "",
  mobile: "",
  course: "",
  college: "",
  year: "",
  interest: "",
  description: "",
  resume: null,
});

const [errors, setErrors] = useState({});


  const handleChange = (e) => {
  const { name, value, files } = e.target;

  setForm({
    ...form,
    [name]: files ? files[0] : value,
  });

  setErrors({
    ...errors,
    [name]: "",
  });
};

//form validation function
  const validateForm = () => {
  const newErrors = {};

  if (!form.name.trim()) newErrors.name = "Full name is required";

  if (!form.email)
    newErrors.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    newErrors.email = "Enter a valid email address";

  if (!form.mobile)
    newErrors.mobile = "Mobile number is required";
  else if (!/^[6-9]\d{9}$/.test(form.mobile))
    newErrors.mobile = "Enter a valid 10-digit mobile number";

  if (!form.course.trim())
    newErrors.course = "Course is required";

  if (!form.year)
    newErrors.year = "Please select your current year";

  if (!form.interest.trim())
    newErrors.interest = "Area of interest is required";

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};


  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!validateForm()) return;

  const data = new FormData();
  Object.keys(form).forEach((key) => {
    if (form[key]) data.append(key, form[key]);
  });

  await api.post("/students", data);
  alert("Application submitted successfully!");

  setForm({
    name: "",
    email: "",
    mobile: "",
    course: "",
    college: "",
    year: "",
    interest: "",
    description: "",
    resume: null,
  });
};


  return (
    <section
      id="join"
      className="relative overflow-hidden
             py-16 md:py-28
             px-4 sm:px-6 lg:px-8
                 bg-gradient-to-br from-[#469ee5] via-[#0a447f] to-[#E6EEF6]"
    >
      {/* ABSTRACT BACKGROUND SHAPES */}
      <div className="absolute inset-0 pointer-events-none hidden md:block">
        <div className="absolute -top-32 -left-32 w-[520px] h-[520px]
                        bg-[#1F3A5F]/10 rounded-full blur-[120px]"></div>

        <div className="absolute top-1/4 -right-40 w-[460px] h-[460px]
                        bg-blue-400/10 rounded-full blur-[120px]"></div>

        <div className="absolute bottom-0 left-1/3 w-[420px] h-[420px]
                        bg-[#1F3A5F]/10 rounded-full blur-[100px]"></div>
      </div>

      {/* FLOATING BUBBLES (HERO STYLE) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-24 left-24 w-40 h-40
                        bg-blue-300/20 rounded-full blur-3xl
                        animate-float-slow"></div>

        <div className="absolute bottom-32 right-32 w-32 h-32
                        bg-blue-400/20 rounded-full blur-2xl
                        animate-float-slower"></div>
      </div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 md:mb-10">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2">
            Start Your Journey Today With Cloud Krishna
          </h2>
          <p className="text-sm md:text-base text-white">
            Fill in your details and get personalized placement guidance
          </p>
        </div>

        {/* FORM CARD */}
        <div className="p-[2px] rounded-2xl bg-gradient-to-r from-blue-500 to-blue-800">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl shadow-xl
                       p-5 sm:p-6 md:p-8
             grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
  type="text"
  name="name"
  value={form.name}
  onChange={handleChange}
  className={`w-full px-3 py-3 md:py-2.5 border rounded-lg
    focus:ring-2 focus:ring-blue-600 outline-none
    ${errors.name ? "border-red-500" : ""}`}
/>
{errors.name && (
  <p className="text-red-500 text-xs mt-1">{errors.name}</p>
)}

            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                required
                onChange={handleChange}
                className="w-full px-3 py-3 md:py-2.5
             border rounded-lg
             focus:ring-2 focus:ring-blue-600
             outline-none"
              />
              {errors.email && (
  <p className="text-red-500 text-xs mt-1">{errors.email}</p>
)}
            </div>

            {/* Mobile */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Mobile Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="mobile"
                required
                onChange={handleChange}
                className="w-full px-3 py-3 md:py-2.5
             border rounded-lg
             focus:ring-2 focus:ring-blue-600
             outline-none"
              />
              {errors.mobile && (
  <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>
)}

            </div>

            {/* course */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Course <span className="text-red-500">*</span>
              </label>
              <select
                name="course"
                required
                onChange={handleChange}
                className="w-full px-3 py-3 md:py-2.5
             border rounded-lg bg-white
             focus:ring-2 focus:ring-blue-600 outline-none"
              >
                <option value="">Select Course</option>
                {courseOptions.map((course) => (
                  <option key={course} value={course}>
                    {course}
                </option>
                ))}
              </select>
              {errors.course && (
  <p className="text-red-500 text-xs mt-1">{errors.course}</p>
)}
              
            </div>

            {/* College / University */}
<div>
  <label className="block text-sm font-medium mb-1">
    College / University
  </label>

  <select
    name="college"
    value={form.college}
    onChange={(e) => {
      setForm({ ...form, college: e.target.value });
      if (e.target.value !== "Other") {
        setCustomCollege("");
      }
    }}
    className="w-full px-3 py-3 md:py-2.5
               border rounded-lg bg-white
               focus:ring-2 focus:ring-blue-600 outline-none"
  >
    <option value="">Select College</option>
    {collegeOptions.map((college) => (
      <option key={college} value={college}>
        {college}
      </option>
    ))}
  </select>
</div>

{form.college === "Other" && (
  <div className="md:col-span-2">
    <label className="block text-sm font-medium mb-1">
      Enter College Name
    </label>

    <input
      type="text"
      value={customCollege}
      onChange={(e) => {
        setCustomCollege(e.target.value);
        setForm({ ...form, college: e.target.value });
      }}
      placeholder="Enter your college name"
      className="w-full px-3 py-3
                 border rounded-lg
                 focus:ring-2 focus:ring-blue-600 outline-none"
    />
  </div>
)}
            

            {/* Current Year */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Current Year <span className="text-red-500">*</span>
              </label>
              <select
                name="year"
                required
                onChange={handleChange}
                className="w-full px-3 py-3 md:py-2.5
             border rounded-lg
             focus:ring-2 focus:ring-blue-600
             outline-none"
              >
                <option value="">Select Year</option>
                <option value={1}>1st Year</option>
                <option value={2}>2nd Year</option>
                <option value={3}>3rd Year</option>
                <option value={4}>Final Year</option>
              </select>
              {errors.year && (
  <p className="text-red-500 text-xs mt-1">{errors.year}</p>
)}

            </div>

            {/* Area of Interest */}
<div className="md:col-span-2">
  <label className="block text-sm font-medium mb-1">
    Area of Interest <span className="text-red-500">*</span>
  </label>

  <select
    name="interest"
    value={form.interest}
    onChange={handleChange}
    className={`w-full px-3 py-3 md:py-2.5
      border rounded-lg bg-white
      focus:ring-2 focus:ring-blue-600 outline-none
      ${errors.interest ? "border-red-500" : ""}`}
  >
    <option value="">Select Area of Interest</option>

    {interestOptions.map((option) => (
      <option key={option} value={option}>
        {option}
      </option>
    ))}
  </select>

  {errors.interest && (
    <p className="text-red-500 text-xs mt-1">
      {errors.interest}
    </p>
  )}
</div>


            {/* Description */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">
                About Yourself
              </label>
              <textarea
                name="description"
                rows="3"
                onChange={handleChange}
                className="w-full px-3 py-3 md:py-2.5
             border rounded-lg
             focus:ring-2 focus:ring-blue-600
             outline-none"
              />
              {errors.interest && (
  <p className="text-red-500 text-xs mt-1">{errors.interest}</p>
)}

            </div>

            {/* Resume */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">
                Upload Resume
              </label>
              <input
                type="file"
                name="resume"
                onChange={handleChange}
                className="w-full text-sm"
              />
            </div>

            {/* Submit */}
            <div className="md:col-span-2 text-center mt-4">
              <button
                type="submit"
                className="w-full sm:w-auto
             px-8 sm:px-10
             py-3
             rounded-full font-semibold text-white
             bg-gradient-to-r from-blue-600 to-blue-900
             hover:scale-105 transition shadow-lg"
              >
                Submit Application
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default StudentForm;
