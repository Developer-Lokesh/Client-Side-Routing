import React from "react";
import { ArrowRight } from "lucide-react";

const Home = () => {
  return (
    <div className="w-full">

      <section className="min-h-[90vh] bg-slate-900 text-white flex items-center">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

          <div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Build Modern <br />
              <span className="text-indigo-500">Web Experiences</span>
            </h1>

            <p className="mt-6 text-slate-300 text-lg">
              We create fast, responsive and scalable web applications
              using modern technologies like React & Tailwind.
            </p>

            <div className="mt-8 flex gap-4">
              <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg flex items-center gap-2">
                Get Started <ArrowRight size={18} />
              </button>

              <button className="px-6 py-3 border border-slate-600 rounded-lg hover:bg-slate-800">
                Learn More
              </button>
            </div>
          </div>

          <div className="hidden md:block">
            <img
              src="./pcImg.png"
              alt="Lokesh"
              className="w-full"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why Choose Us?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">Fast Performance</h3>
              <p className="text-gray-600">
                Optimized code for blazing fast speed and smooth experience.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">Responsive Design</h3>
              <p className="text-gray-600">
                Perfect look on mobile, tablet and desktop devices.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">Modern Tech</h3>
              <p className="text-gray-600">
                Built using React, Tailwind and latest best practices.
              </p>
            </div>

          </div>
        </div>
      </section>

      <section className="py-16 bg-indigo-600 text-white text-center">
        <h2 className="text-3xl font-bold">
          Ready to build something awesome?
        </h2>
        <p className="mt-4 text-indigo-200">
          Start your journey with us today.
        </p>

        <button className="mt-6 px-8 py-3 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-gray-200">
          Contact Us
        </button>
      </section>

    </div>
  );
};

export default Home;
