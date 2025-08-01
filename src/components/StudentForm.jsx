import React, { useState } from "react";

const StudentForm = () => {
  const [formData, setFormData] = useState({
    student_name: "",
    gender: "",
    parent_name: "",
    email_id: "",
    contact_no: "",
    grade_level: 1,
    board: "",
    school_name: "",
    subjects: "",
    address: "",
    how_did_you_know_about_us: "",
  });

  const [errors, setErrors] = useState({
    student_name: "",
    parent_name: "",
    email_id: "",
    contact_no: "",
    gender: "",
    board: "",
    school_name: "",
    subjects: "",
    address: "",
    how_did_you_know_about_us: "",
  });

  const [message, setMessage] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateField = (name, value) => {
    let error = "";

    switch (name) {
      case "student_name":
        if (!value.trim()) {
          error = "Student name is required.";
        } else if (value.trim().length < 2) {
          error = "Student name must be at least 2 characters.";
        } else if (!/^[a-zA-Z\s]+$/.test(value.trim())) {
          error = "Student name should only contain letters and spaces.";
        }
        break;

      case "parent_name":
        if (!value.trim()) {
          error = "Parent name is required.";
        } else if (!/^[a-zA-Z\s]+$/.test(value.trim())) {
          error = "Parent name should only contain letters and spaces.";
        }
        break;

      case "email_id":
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!value.trim()) {
          error = "Email is required.";
        } else if (!emailRegex.test(value)) {
          error = "Invalid email format.";
        }
        break;

      case "contact_no":
        const contactNoRegex = /^\d{10}$/;
        if (!value.trim()) {
          error = "Contact number is required.";
        } else if (!contactNoRegex.test(value)) {
          error = "Contact number must be exactly 10 digits.";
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

      case "school_name":
        if (!value.trim()) {
          error = "School name is required.";
        }
        break;

      case "subjects":
        if (!value.trim()) {
          error = "At least one subject is required.";
        }
        break;

      case "address":
        if (!value.trim()) {
          error = "Address is required.";
        } else if (value.trim().length < 10) {
          error = "Please provide a complete address (minimum 10 characters).";
        }
        break;

      case "how_did_you_know_about_us":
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (validateForm()) {
      try {
        const response = await fetch(
          "http://localhost:5001/api/students/register",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
          }
        );

        if (response.ok) {
          setMessage("Successfully registered student!");
          setFormData({
            student_name: "",
            gender: "",
            parent_name: "",
            email_id: "",
            contact_no: "",
            grade_level: 1,
            board: "",
            school_name: "",
            subjects: "",
            address: "",
            how_did_you_know_about_us: "",
          });
          setErrors({});
        } else {
          const errorData = await response.json();
          setMessage(errorData.message || "Failed to register student.");
        }
      } catch (error) {
        console.error("Error:", error);
        setMessage("Network error. Please try again later.");
      }
    } else {
      setMessage("Please fill in all required fields correctly.");
    }
    setIsSubmitting(false);
  };

  const submitButton = (
    <button
      type="submit"
      disabled={isSubmitting}
      className={`w-full md:w-auto px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg transition duration-200 
        ${
          isSubmitting ? "opacity-50 cursor-not-allowed" : "hover:bg-indigo-700"
        }`}
    >
      {isSubmitting ? "Submitting..." : "Submit"}
    </button>
  );

  return (
    <div className="max-w-7xl mx-auto mt-4 md:mt-8 p-4 md:p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
        Student Registration
      </h2>

      <p className="text-sm text-gray-600 mb-4 text-center">
        Fields marked with <span className="text-red-500">*</span> are required
      </p>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {/* Left Column */}
        <div className="space-y-6">
          {/* Personal Information */}
          <fieldset className="border border-gray-300 p-4 rounded-lg">
            <legend className="text-lg font-semibold text-gray-700 px-2">
              Personal Information
            </legend>

            {/* Student Name */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Student Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="student_name"
                value={formData.student_name}
                onChange={handleChange}
                placeholder="Enter student name"
                className={`w-full p-2 border rounded-lg focus:ring focus:ring-indigo-200 ${
                  errors.student_name ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.student_name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.student_name}
                </p>
              )}
            </div>

            {/* Gender */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Gender <span className="text-red-500">*</span>
              </label>
              <div className="flex flex-wrap gap-4">
                {"Male Female Other".split(" ").map((gender) => (
                  <label key={gender} className="flex items-center">
                    <input
                      type="radio"
                      name="gender"
                      value={gender}
                      checked={formData.gender === gender}
                      onChange={handleChange}
                      className="mr-2"
                    />
                    {gender}
                  </label>
                ))}
              </div>
              {errors.gender && (
                <p className="text-red-500 text-sm mt-1">{errors.gender}</p>
              )}
            </div>

            {/* Parent Name */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Parent Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="parent_name"
                value={formData.parent_name}
                onChange={handleChange}
                placeholder="Enter parent name"
                className={`w-full p-2 border rounded-lg focus:ring focus:ring-indigo-200 ${
                  errors.parent_name ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.parent_name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.parent_name}
                </p>
              )}
            </div>

            {/* Grade Level */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Grade Level <span className="text-red-500">*</span>:{" "}
                {formData.grade_level}
              </label>
              <input
                type="range"
                name="grade_level"
                min="1"
                max="12"
                value={formData.grade_level}
                onChange={handleChange}
                className="w-full"
              />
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
                name="email_id"
                value={formData.email_id}
                onChange={handleChange}
                placeholder="Enter email"
                className={`w-full p-2 border rounded-lg focus:ring focus:ring-indigo-200 ${
                  errors.email_id ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.email_id && (
                <p className="text-red-500 text-sm mt-1">{errors.email_id}</p>
              )}
            </div>

            {/* Contact Number */}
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
                className={`w-full p-2 border rounded-lg focus:ring focus:ring-indigo-200 ${
                  errors.contact_no ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.contact_no && (
                <p className="text-red-500 text-sm mt-1">{errors.contact_no}</p>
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
                className={`w-full p-2 border rounded-lg focus:ring focus:ring-indigo-200 ${
                  errors.board ? "border-red-500" : "border-gray-300"
                }`}
              />
            </div>

            {/* School Name */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                School Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="school_name"
                value={formData.school_name}
                onChange={handleChange}
                placeholder="Enter school name"
                className={`w-full p-2 border rounded-lg focus:ring focus:ring-indigo-200 ${
                  errors.school_name ? "border-red-500" : "border-gray-300"
                }`}
              />
            </div>

            {/* Subjects */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Subjects <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="subjects"
                value={formData.subjects}
                onChange={handleChange}
                placeholder="Enter subjects"
                className={`w-full p-2 border rounded-lg focus:ring focus:ring-indigo-200 ${
                  errors.subjects ? "border-red-500" : "border-gray-300"
                }`}
              />
            </div>
          </fieldset>

          {/* Additional Information */}
          <fieldset className="border border-gray-300 p-4 rounded-lg">
            <legend className="text-lg font-semibold text-gray-700 px-2">
              Additional Information
            </legend>

            {/* Address */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Address <span className="text-red-500">*</span>
              </label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter address"
                rows="3"
                className={`w-full p-2 border rounded-lg focus:ring focus:ring-indigo-200 ${
                  errors.address ? "border-red-500" : "border-gray-300"
                }`}
              />
            </div>

            {/* How Did You Know About Us */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                How Did You Know About Us?
              </label>
              <input
                type="text"
                name="how_did_you_know_about_us"
                value={formData.how_did_you_know_about_us}
                onChange={handleChange}
                placeholder="Tell us how you found us"
                className="w-full p-2 border rounded-lg focus:ring focus:ring-indigo-200"
              />
            </div>
          </fieldset>
        </div>

        {/* Submit Button and Message */}
        <div className="col-span-1 md:col-span-2 text-center">
          {submitButton}

          {message && (
            <p
              className={`mt-4 font-medium ${
                message.includes("Successfully")
                  ? "text-green-500"
                  : "text-red-500"
              }`}
            >
              {message}
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

export default StudentForm;
