import React from "react";
import { Code, Globe, Shield } from "lucide-react";

const Service = () => {
  return (
    <div className="min-h-screen bg-gray-100 px-4 py-12">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold text-center text-gray-800 mb-4">
          Our Services
        </h1>
        <p className="text-center text-gray-600 mb-12">
          We provide high-quality solutions to grow your business
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white rounded-2xl shadow p-6 hover:shadow-xl transition">
            <Code className="text-indigo-600 mb-4" size={40} />
            <h3 className="text-xl font-semibold mb-2">
              Web Development
            </h3>
            <p className="text-gray-600">
              Modern, fast and responsive websites using React and Tailwind.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6 hover:shadow-xl transition">
            <Globe className="text-indigo-600 mb-4" size={40} />
            <h3 className="text-xl font-semibold mb-2">
              Full Stack Solutions
            </h3>
            <p className="text-gray-600">
              Complete frontend + backend solutions using modern tech stack.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6 hover:shadow-xl transition">
            <Shield className="text-indigo-600 mb-4" size={40} />
            <h3 className="text-xl font-semibold mb-2">
              Secure Applications
            </h3>
            <p className="text-gray-600">
              Focused on security, performance and scalability.
            </p>
          </div>

        </div>

        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold text-gray-800">
            Need a custom service?
          </h2>
          <p className="text-gray-600 mt-2">
            Let’s build something amazing together.
          </p>

          <button className="mt-6 px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold">
            Contact Us
          </button>
        </div>

      </div>
    </div>
  );
};

export default Service;
