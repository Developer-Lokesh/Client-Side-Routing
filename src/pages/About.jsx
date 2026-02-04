import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-2xl p-8">

        <h1 className="text-4xl font-bold text-gray-800 mb-4 text-center">
          About Us
        </h1>

        <p className="text-gray-600 text-center mb-8">
          Learn more about who we are and what we do
        </p>

        <div className="grid md:grid-cols-2 gap-8">

          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              Who We Are
            </h2>
            <p className="text-gray-600 leading-relaxed">
              We are passionate developers focused on building modern,
              user-friendly web applications. Our goal is to create fast,
              responsive, and scalable solutions using the latest technologies.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              What We Do
            </h2>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>Frontend Development (React, Tailwind)</li>
              <li>Backend Development (Node, Express)</li>
              <li>Full Stack Web Applications</li>
              <li>UI / UX Focused Design</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 text-center">
          <p className="text-gray-700">
            Building the future, one line of code at a time.
          </p>
        </div>

      </div>
    </div>
  );
};

export default About;
