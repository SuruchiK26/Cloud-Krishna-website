import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Steps from "../components/Steps";
import Programs from "../components/Programs";
import Testimonials from "../components/Testimonials";
import StudentForm from "../components/StudentForm";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Steps />
      <Programs />
      <Testimonials />
      <StudentForm />
      <Footer />
    </>
  );
}

export default Home;
