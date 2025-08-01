import React, { useState } from "react";
import { Link } from "react-router-dom";
import StudentForm from "./StudentForm";
import TeacherForm from "./TeacherForm";
import FreeDemoForm from "./FreeDemoForm";

const Registration = () => {
  const [selectedForm, setSelectedForm] = useState("StudentForm");

  const formOptions = [
    { value: "StudentForm", label: "Student Registration" },
    { value: "TeacherForm", label: "Teacher Registration" },
    { value: "FreeDemoForm", label: "Free Demo Registration" },
  ];

  const renderForm = () => {
    switch (selectedForm) {
      case "StudentForm":
        return <StudentForm />;
      case "TeacherForm":
        return <TeacherForm />;
      case "FreeDemoForm":
        return <FreeDemoForm />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <div className="text-center flex-grow">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Registration Portal
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Choose the type of registration you'd like to proceed with
            </p>
          </div>
          <Link
            to="/login"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Admin Login
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 ml-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
              />
            </svg>
          </Link>
        </div>

        <div className="max-w-md mx-auto mb-8">
          <label
            htmlFor="form-select"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Select Registration Type:
          </label>
          <div className="relative bg-slate-200 rounded-2xl pl-1 pr-3">
            <select
              id="form-select"
              value={selectedForm}
              onChange={(e) => setSelectedForm(e.target.value)}
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
            >
              {formOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow">{renderForm()}</div>
      </div>
    </div>
  );
};

export default Registration;
