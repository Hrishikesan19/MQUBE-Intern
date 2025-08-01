import React, { useState } from "react";

const TeacherForm = () => {
  const [formData, setFormData] = useState({
    full_name: "",
    gender: "",
    email: "",
    contact_no: "",
    qualification: "",
    experience: "",
    subjects: "",
    preferred_grades: "",
    address: "",
    resume_url: "",
    teaching_mode: "", // Online/Offline/Both
    availability: "", // Full-time/Part-time
    expected_salary: "",
  });

  const [errors, setErrors] = useState({
    full_name: "",
    gender: "",
    email: "",
    contact_no: "",
    qualification: "",
    experience: "",
    subjects: "",
    preferred_grades: "",
    address: "",
    resume_url: "",
    teaching_mode: "",
    availability: "",
    expected_salary: "",
  });

  const [message, setMessage] = useState("");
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
        const phoneRegex = /^\d{10}$/;
        if (!value.trim()) {
          error = "Contact number is required.";
        } else if (!phoneRegex.test(value)) {
          error = "Must be exactly 10 digits.";
        }
        break;

      case "qualification":
        if (!value.trim()) {
          error = "Qualification is required.";
        }
        break;

      case "experience":
        if (!value.trim()) {
          error = "Experience is required.";
        }
        break;

      case "subjects":
        if (!value.trim()) {
          error = "At least one subject is required.";
        }
        break;

      case "preferred_grades":
        if (!value.trim()) {
          error = "Preferred grades are required.";
        }
        break;

      case "teaching_mode":
        if (!value) {
          error = "Please select a teaching mode.";
        }
        break;

      case "availability":
        if (!value) {
          error = "Please select availability.";
        }
        break;

      case "expected_salary":
        if (!value.trim()) {
          error = "Expected salary is required.";
        } else if (isNaN(value) || Number(value) <= 0) {
          error = "Please enter a valid salary amount.";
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (validateForm()) {
      try {
        const response = await fetch(
          "http://localhost:5001/api/teachers/register",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
          }
        );

        if (response.ok) {
          setMessage("Successfully registered as a teacher!");
          // Reset form
          setFormData({
            full_name: "",
            gender: "",
            email: "",
            contact_no: "",
            qualification: "",
            experience: "",
            subjects: "",
            preferred_grades: "",
            address: "",
            resume_url: "",
            teaching_mode: "",
            availability: "",
            expected_salary: "",
          });
          setErrors({});
        } else {
          const errorData = await response.json();
          setMessage(errorData.message || "Failed to register.");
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

  return (
    <div className="max-w-7xl mx-auto mt-4 md:mt-8 p-4 md:p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
        Teacher Registration
      </h2>

      <p className="text-sm text-gray-600 mb-4 text-center">
        Fields marked with <span className="text-red-500">*</span> are required
      </p>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <div className="space-y-6">
          {/* Personal Information */}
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
                <p className="text-red-500 text-sm mt-1">{errors.full_name}</p>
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

            {/* Contact Information */}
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
                <p className="text-red-500 text-sm mt-1">{errors.contact_no}</p>
              )}
            </div>
          </fieldset>

          {/* Qualifications */}
          <fieldset className="border border-gray-300 p-4 rounded-lg">
            <legend className="text-lg font-semibold text-gray-700 px-2">
              Qualifications
            </legend>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Qualification <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="qualification"
                value={formData.qualification}
                onChange={handleChange}
                placeholder="Enter your qualification"
                className="w-full p-2 border rounded-lg focus:ring focus:ring-indigo-200"
              />
              {errors.qualification && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.qualification}
                </p>
              )}
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Experience (in years) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                placeholder="Enter years of experience"
                className="w-full p-2 border rounded-lg focus:ring focus:ring-indigo-200"
              />
              {errors.experience && (
                <p className="text-red-500 text-sm mt-1">{errors.experience}</p>
              )}
            </div>
          </fieldset>
        </div>

        <div className="space-y-6">
          {/* Teaching Details */}
          <fieldset className="border border-gray-300 p-4 rounded-lg">
            <legend className="text-lg font-semibold text-gray-700 px-2">
              Teaching Details
            </legend>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Subjects <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="subjects"
                value={formData.subjects}
                onChange={handleChange}
                placeholder="Enter subjects you can teach"
                className="w-full p-2 border rounded-lg focus:ring focus:ring-indigo-200"
              />
              {errors.subjects && (
                <p className="text-red-500 text-sm mt-1">{errors.subjects}</p>
              )}
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Preferred Grades <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="preferred_grades"
                value={formData.preferred_grades}
                onChange={handleChange}
                placeholder="Enter preferred grades"
                className="w-full p-2 border rounded-lg focus:ring focus:ring-indigo-200"
              />
              {errors.preferred_grades && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.preferred_grades}
                </p>
              )}
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Teaching Mode <span className="text-red-500">*</span>
              </label>
              <select
                name="teaching_mode"
                value={formData.teaching_mode}
                onChange={handleChange}
                className="w-full p-2 border rounded-lg focus:ring focus:ring-indigo-200"
              >
                <option value="">Select Teaching Mode</option>
                <option value="Online">Online</option>
                <option value="Offline">Offline</option>
                <option value="Both">Both</option>
              </select>
              {errors.teaching_mode && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.teaching_mode}
                </p>
              )}
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Availability <span className="text-red-500">*</span>
              </label>
              <select
                name="availability"
                value={formData.availability}
                onChange={handleChange}
                className="w-full p-2 border rounded-lg focus:ring focus:ring-indigo-200"
              >
                <option value="">Select Availability</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
              </select>
              {errors.availability && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.availability}
                </p>
              )}
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Expected Salary <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="expected_salary"
                value={formData.expected_salary}
                onChange={handleChange}
                placeholder="Enter expected salary"
                className="w-full p-2 border rounded-lg focus:ring focus:ring-indigo-200"
              />
              {errors.expected_salary && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.expected_salary}
                </p>
              )}
            </div>
          </fieldset>

          {/* Additional Information */}
          <fieldset className="border border-gray-300 p-4 rounded-lg">
            <legend className="text-lg font-semibold text-gray-700 px-2">
              Additional Information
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

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Resume URL
              </label>
              <input
                type="url"
                name="resume_url"
                value={formData.resume_url}
                onChange={handleChange}
                placeholder="Enter resume URL"
                className="w-full p-2 border rounded-lg focus:ring focus:ring-indigo-200"
              />
              {errors.resume_url && (
                <p className="text-red-500 text-sm mt-1">{errors.resume_url}</p>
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

export default TeacherForm;
