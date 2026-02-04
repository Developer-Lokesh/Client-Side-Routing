import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";

const ContactUs = () => {
  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-8">

        <h1 className="text-4xl font-bold text-center text-gray-800 mb-4">
          Contact Us
        </h1>
        <p className="text-center text-gray-600 mb-10">
          We'd love to hear from you. Reach out anytime!
        </p>

        <div className="grid md:grid-cols-2 gap-10">

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Mail className="text-indigo-600" />
              <span className="text-gray-700">support@example.com</span>
            </div>

            <div className="flex items-center gap-4">
              <Phone className="text-indigo-600" />
              <span className="text-gray-700">+91 1234567890</span>
            </div>

            <div className="flex items-center gap-4">
              <MapPin className="text-indigo-600" />
              <span className="text-gray-700">
                Moradabad, Uttar Pradesh, India
              </span>
            </div>

            <p className="text-gray-600 pt-4">
              Our team is always available to help you with your queries and
              projects.
            </p>
          </div>

          <form className="space-y-5">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold"
            >
              Send Message
            </button>
          </form>

        </div>
      </div>
    </div>
  );
};

export default ContactUs;
