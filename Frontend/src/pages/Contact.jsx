import React, { useState } from "react";
import { Mail, User, Phone, MessageSquare, Send, MapPin, Clock, AlertCircle } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};

    if (!form.name.trim()) {
      errs.name = "Name is required";
    }

    if (!form.email.trim()) {
      errs.email = "Email is required";
    } 

    if (form.phone) {
      const phoneRe = /^[0-9]{7,15}$/;
      if (!phoneRe.test(form.phone)) {
        errs.phone = "Phone must be 7-15 digits (numbers only)";
      }
    }

    if (!form.message.trim()) {
      errs.message = "Message is required";
    } else if (form.message.trim().length < 10) {
      errs.message = "Message must be at least 10 characters";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      const firstError = Object.values(errors)[0] || "Please fix the form errors";
      alert("Form has errors. " + firstError);
      return;
    }

    try {
      alert("Message sent successfully. Thank you!");
      setForm({ name: "", email: "", phone: "", message: "" });
      setErrors({});
    } catch (err) {
      console.error(err);
      alert("Failed to send message. Try again later.");
    }
  };

  const handleReset = () => {
    setForm({ name: "", email: "", phone: "", message: "" });
    setErrors({});
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-amber-50 via-orange-50 to-amber-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-block bg-linear-to-r from-amber-600 to-orange-600 p-4 rounded-full shadow-lg mb-6">
            <Mail className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-linear-to-r from-amber-600 to-orange-600 mb-4">
            Contact Us
          </h1>
          <p className="text-lg text-gray-700">
            We'd love to hear from you. Send us a message!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <div className="space-y-6">

            {/* Email Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Mail className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">Email Us</h3>
                  <p className="text-gray-600">
                    info@staysphere.com<br />
                    support@staysphere.com
                  </p>
                </div>
              </div>
            </div>

            {/* Phone Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
              <div className="flex items-start space-x-4">
                <div className="bg-green-100 p-3 rounded-lg">
                  <Phone className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">Call Us</h3>
                  <p className="text-gray-600">
                    +91 1234567890<br />
                    +91 0987654321
                  </p>
                </div>
              </div>
            </div>

            {/* Hours Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
              <div className="flex items-start space-x-4">
                <div className="bg-purple-100 p-3 rounded-lg">
                  <Clock className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">Working Hours</h3>
                  <p className="text-gray-600">
                    Mon - Fri: 9AM - 9PM<br />
                    Sat - Sun: 10AM - 6PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-2xl p-8 border border-amber-100">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Send us a Message</h2>

            <form onSubmit={handleSubmit} onReset={handleReset} noValidate>
              <div className="space-y-6">
                {/* Name Field */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm">
                    Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-amber-600" />
                    </div>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      type="text"
                      required
                      placeholder="Enter your name"
                      className={`w-full pl-12 pr-4 py-3 border-2 ${
                        errors.name ? 'border-red-500' : 'border-gray-200'
                      } rounded-xl focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition-all duration-300`}
                    />
                  </div>
                  {errors.name && (
                    <div className="flex items-center space-x-1 mt-2 text-red-600 text-sm">
                      <AlertCircle className="w-4 h-4" />
                      <span>{errors.name}</span>
                    </div>
                  )}
                </div>

                {/* Email Field */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-amber-600" />
                    </div>
                    <input
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      type="email"
                      required
                      placeholder="Enter your email"
                      className={`w-full pl-12 pr-4 py-3 border-2 ${
                        errors.email ? 'border-red-500' : 'border-gray-200'
                      } rounded-xl focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition-all duration-300`}
                    />
                  </div>
                  {errors.email && (
                    <div className="flex items-center space-x-1 mt-2 text-red-600 text-sm">
                      <AlertCircle className="w-4 h-4" />
                      <span>{errors.email}</span>
                    </div>
                  )}
                </div>

                {/* Phone Field */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm">
                    Phone <span className="text-gray-500 text-xs">(optional)</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Phone className="h-5 w-5 text-amber-600" />
                    </div>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      type="text"
                      placeholder="Numbers only"
                      className={`w-full pl-12 pr-4 py-3 border-2 ${
                        errors.phone ? 'border-red-500' : 'border-gray-200'
                      } rounded-xl focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition-all duration-300`}
                    />
                  </div>
                  {errors.phone && (
                    <div className="flex items-center space-x-1 mt-2 text-red-600 text-sm">
                      <AlertCircle className="w-4 h-4" />
                      <span>{errors.phone}</span>
                    </div>
                  )}
                </div>

                {/* Message Field */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute top-3 left-4 pointer-events-none">
                      <MessageSquare className="h-5 w-5 text-amber-600" />
                    </div>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows="5"
                      required
                      placeholder="Enter your message (min 10 characters)"
                      className={`w-full pl-12 pr-4 py-3 border-2 ${
                        errors.message ? 'border-red-500' : 'border-gray-200'
                      } rounded-xl focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition-all duration-300`}
                    />
                  </div>
                  {errors.message && (
                    <div className="flex items-center space-x-1 mt-2 text-red-600 text-sm">
                      <AlertCircle className="w-4 h-4" />
                      <span>{errors.message}</span>
                    </div>
                  )}
                </div>

                {/* Buttons */}
                <div className="flex space-x-4 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-linear-to-r from-amber-600 to-orange-600 text-white py-4 rounded-xl font-bold text-lg hover:from-amber-700 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
                  >
                    <Send className="w-5 h-5" />
                    <span>Send Message</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}