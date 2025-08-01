import React, { useState } from "react";

const FreeDemoForm = () => {
  const [formData, setFormData] = useState({
    full_name: "",
    gender: "",
    email: "",
    contact_no: "",
    whatsapp_no: "",
    board: "",
    grade: "",
    address: "",
  });

  const [errors, setErrors] = useState({
    full_name: "",
    gender: "",
    email: "",
    contact_no: "",
    whatsapp_no: "",
    board: "",
    grade: "",
    address: "",
  });

  const [message, setMessage] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [isVerificationStep, setIsVerificationStep] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateField = (name, value) => {
    let error = "";

    switch (name) {
      case "full_name":
        if (!value.trim()) {
          error = "Full name is required.";
        } else if (!/^[a-zA-Z\s]+$/.test(value.trim())) {
          error = "Name should only contain letters and spaces.";
        }
        break;

      case "email":
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!value.trim()) {
          error = "Email is required.";
        } else if (!emailRegex.test(value)) {
          error = "Invalid email format.";
        }
        break;

      case "contact_no":
      case "whatsapp_no":
        const phoneRegex = /^\d{10}$/;
        if (!value.trim()) {
          error = `${
            name === "contact_no" ? "Contact" : "WhatsApp"
          } number is required.`;
        } else if (!phoneRegex.test(value)) {
          error = "Must be exactly 10 digits.";
        }
        break;

      case "gender":
        if (!value) {
          error = "Please select a gender.";
        }
        break;

      case "board":
        if (!value.trim()) {
          error = "Board name is required.";
        }
        break;

      case "grade":
        if (!value.trim()) {
          error = "Grade is required.";
        }
        break;

      case "address":
        if (!value.trim()) {
          error = "Address is required.";
        } else if (value.trim().length < 10) {
          error = "Please provide a complete address (minimum 10 characters).";
        }
        break;

      default:
        break;
    }
    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const error = validateField(name, value);

    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: error });
  };

  const validateForm = () => {
    let isValid = true;
    let newErrors = {};

    for (let field in formData) {
      const error = validateField(field, formData[field]);
      if (error) {
        isValid = false;
        newErrors[field] = error;
      }
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch(
        "http://localhost:5001/api/freedemo/verify-email",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: formData.email,
            verificationCode: verificationCode,
          }),
        }
      );

      const result = await response.text();
      setMessage(result || "Email verified successfully.");
    } catch (error) {
      console.error("Error:", error);
      setMessage("Failed to verify email.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerificationCodeChange = (e) => {
    setVerificationCode(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (validateForm()) {
      try {
        const response = await fetch(
          "http://localhost:5001/api/freedemo/register",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
          }
        );

        if (response.status === 201) {
          setMessage("Successfully registered for Free Demo.");
          setIsVerificationStep(true);
        } else {
          const result = await response.json();
          setMessage(result.message || "Failed to register for Free Demo.");
        }
      } catch (error) {
        console.error("Error:", error);
        setMessage("Failed to register for Free Demo.");
      }
    } else {
      setMessage("Please fill in all required fields correctly.");
    }
    setIsSubmitting(false);
  };

  return (
    <div className="max-w-7xl mx-auto mt-4 md:mt-8 p-4 md:p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
        Free Demo Registration
      </h2>

      <p className="text-sm text-gray-600 mb-4 text-center">
        Fields marked with <span className="text-red-500">*</span> are required
      </p>

      {isVerificationStep ? (
        <div className="max-w-md mx-auto">
          <h3 className="text-lg font-semibold mb-4 text-center">
            Verify Your Email
          </h3>
          <p className="text-gray-600 mb-4 text-center">
            A verification code has been sent to your email.
          </p>
          <form onSubmit={handleVerify} className="space-y-4">
            <div className="mb-4">
              <input
                type="text"
                name="verificationCode"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                placeholder="Enter Verification Code"
                className="w-full p-2 border rounded-lg focus:ring focus:ring-indigo-200"
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full md:w-auto px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg transition duration-200 
                ${
                  isSubmitting
                    ? "opacity-50 cursor-not-allowed"
                    : "hover:bg-indigo-700"
                }`}
            >
              {isSubmitting ? "Verifying..." : "Verify"}
            </button>
          </form>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Left Column */}
          <div className="space-y-6">
            <fieldset className="border border-gray-300 p-4 rounded-lg">
              <legend className="text-lg font-semibold text-gray-700 px-2">
                Personal Information
              </legend>

              {/* Full Name */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full p-2 border rounded-lg focus:ring focus:ring-indigo-200"
                />
                {errors.full_name && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.full_name}
                  </p>
                )}
              </div>

              {/* Gender */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Gender <span className="text-red-500">*</span>
                </label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-lg focus:ring focus:ring-indigo-200"
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                {errors.gender && (
                  <p className="text-red-500 text-sm mt-1">{errors.gender}</p>
                )}
              </div>
            </fieldset>

            {/* Contact Information */}
            <fieldset className="border border-gray-300 p-4 rounded-lg">
              <legend className="text-lg font-semibold text-gray-700 px-2">
                Contact Information
              </legend>

              {/* Email */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full p-2 border rounded-lg focus:ring focus:ring-indigo-200"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                )}
              </div>

              {/* Contact Numbers */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Contact Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="contact_no"
                  value={formData.contact_no}
                  onChange={handleChange}
                  placeholder="Enter contact number"
                  className="w-full p-2 border rounded-lg focus:ring focus:ring-indigo-200"
                />
                {errors.contact_no && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.contact_no}
                  </p>
                )}
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  WhatsApp Number
                </label>
                <input
                  type="text"
                  name="whatsapp_no"
                  value={formData.whatsapp_no}
                  onChange={handleChange}
                  placeholder="Enter WhatsApp number"
                  className="w-full p-2 border rounded-lg focus:ring focus:ring-indigo-200"
                />
                {errors.whatsapp_no && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.whatsapp_no}
                  </p>
                )}
              </div>
            </fieldset>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Academic Information */}
            <fieldset className="border border-gray-300 p-4 rounded-lg">
              <legend className="text-lg font-semibold text-gray-700 px-2">
                Academic Information
              </legend>

              {/* Board */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Board <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="board"
                  value={formData.board}
                  onChange={handleChange}
                  placeholder="Enter board name"
                  className="w-full p-2 border rounded-lg focus:ring focus:ring-indigo-200"
                />
                {errors.board && (
                  <p className="text-red-500 text-sm mt-1">{errors.board}</p>
                )}
              </div>

              {/* Grade */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Grade <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="grade"
                  value={formData.grade}
                  onChange={handleChange}
                  placeholder="Enter grade"
                  className="w-full p-2 border rounded-lg focus:ring focus:ring-indigo-200"
                />
                {errors.grade && (
                  <p className="text-red-500 text-sm mt-1">{errors.grade}</p>
                )}
              </div>
            </fieldset>

            {/* Address */}
            <fieldset className="border border-gray-300 p-4 rounded-lg">
              <legend className="text-lg font-semibold text-gray-700 px-2">
                Address Information
              </legend>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Address <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter your address"
                  rows="3"
                  className="w-full p-2 border rounded-lg focus:ring focus:ring-indigo-200"
                />
                {errors.address && (
                  <p className="text-red-500 text-sm mt-1">{errors.address}</p>
                )}
              </div>
            </fieldset>
          </div>

          {/* Submit Button and Message */}
          <div className="col-span-1 md:col-span-2 text-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full md:w-auto px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg transition duration-200 
                ${
                  isSubmitting
                    ? "opacity-50 cursor-not-allowed"
                    : "hover:bg-indigo-700"
                }`}
            >
              {isSubmitting ? "Submitting..." : "Submit"}
            </button>
          </div>
        </form>
      )}

      {message && (
        <p
          className={`mt-4 text-center font-medium ${
            message.includes("Successfully") ? "text-green-500" : "text-red-500"
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
};

export default FreeDemoForm;
