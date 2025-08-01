import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const AdminDashboard = () => {
  const { randomString } = useParams();
  const navigate = useNavigate();
  const [selectedData, setSelectedData] = useState("freedemo");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRowData, setSelectedRowData] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const validateSession = () => {
      const storedRandomString = localStorage.getItem("adminRandomString");
      const storedTimestamp = localStorage.getItem("adminTimestamp");
      const expiryDuration = 60 * 60 * 1000; // 1 hour in milliseconds
      const currentTime = Date.now();

      if (
        !storedRandomString ||
        !storedTimestamp ||
        randomString !== storedRandomString
      ) {
        alert("Invalid or expired session. Please log in again.");
        navigate("/login");
      } else if (currentTime - storedTimestamp > expiryDuration) {
        alert("Session expired. Please log in again.");
        navigate("/login");
      }
    };

    validateSession();
  }, [randomString, navigate]);

  useEffect(() => {
    fetchData(selectedData);
  }, [selectedData]);

  const fetchData = async (type) => {
    setLoading(true);
    try {
      let response;
      if (type === "freedemo") {
        response = await axios.get("http://localhost:5001/api/freedemo/all");
      } else if (type === "students") {
        response = await axios.get(
          "http://localhost:5001/api/students/students"
        );
      } else if (type === "teachers") {
        response = await axios.get(
          "http://localhost:5001/api/teachers/teachers"
        );
      }
      setData(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminRandomString");
    localStorage.removeItem("adminTimestamp");
    navigate("/login");
  };

  const handleDropdownChange = (event) => {
    setSelectedData(event.target.value);
    setSearchQuery(""); // Reset search when changing data type
  };

  const getHeading = () => {
    switch (selectedData) {
      case "freedemo":
        return "Free Demo Registrations";
      case "students":
        return "Student Registrations";
      case "teachers":
        return "Teacher Registrations";
      default:
        return "Admin Dashboard";
    }
  };

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value.toLowerCase());
  };

  const handleRowClick = (row) => {
    setSelectedRowData(row);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const renderColumns = () => {
    if (selectedData === "freedemo") {
      return [
        { label: "Full Name", field: "full_name" },
        { label: "Gender", field: "gender" },
        { label: "Email", field: "email" },
        { label: "Contact No", field: "contact_no" },
        { label: "Board", field: "board" },
        { label: "Grade", field: "grade" },
        { label: "Address", field: "address" },
        { label: "Verified", field: "is_verified" },
      ];
    } else if (selectedData === "students") {
      return [
        { label: "Student Name", field: "student_name" },
        { label: "Parent Name", field: "parent_name" },
        { label: "Email", field: "email_id" },
        { label: "Contact No", field: "contact_no" },
        { label: "Grade Level", field: "grade_level" },
        { label: "Board", field: "board" },
        { label: "School Name", field: "school_name" },
      ];
    } else if (selectedData === "teachers") {
      return [
        { label: "Full Name", field: "full_name" },
        { label: "Qualification", field: "qualification" },
        { label: "Subjects", field: "subjects" },
        { label: "Experience", field: "experience_years" },
        { label: "Email", field: "email_id" },
        { label: "Contact No", field: "contact_no" },
      ];
    }
    return [];
  };

  const filteredData = data.filter((item) => {
    const safeToLower = (value) =>
      typeof value === "string" ? value.toLowerCase() : "";
    return renderColumns().some((col) =>
      safeToLower(item[col.field]).includes(searchQuery)
    );
  });

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900">{getHeading()}</h1>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow p-6">
          {/* Controls */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-6 space-y-4 md:space-y-0">
            <div className="w-full md:w-1/3">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Select Data Type
              </label>
              <select
                value={selectedData}
                onChange={handleDropdownChange}
                className="w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="freedemo">Free Demo</option>
                <option value="students">Students</option>
                <option value="teachers">Teachers</option>
              </select>
            </div>

            <div className="w-full md:w-1/3">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Search
              </label>
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search..."
                className="w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Table */}
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    {renderColumns().map((col) => (
                      <th
                        key={col.field}
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        {col.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredData.length > 0 ? (
                    filteredData.map((item, index) => (
                      <tr
                        key={index}
                        onClick={() => handleRowClick(item)}
                        className="hover:bg-gray-50 cursor-pointer transition-colors"
                      >
                        {renderColumns().map((col) => (
                          <td
                            key={col.field}
                            className="px-6 py-4 whitespace-nowrap text-sm text-gray-500"
                          >
                            {item[col.field]}
                          </td>
                        ))}
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={renderColumns().length}
                        className="px-6 py-4 text-center text-sm text-gray-500"
                      >
                        No data available
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && selectedRowData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-900">Details</h2>
                <button
                  onClick={handleCloseModal}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <span className="sr-only">Close</span>
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
              <div className="space-y-4">
                {Object.entries(selectedRowData).map(([key, value]) => (
                  <div key={key} className="grid grid-cols-3 gap-4">
                    <dt className="text-sm font-medium text-gray-500">
                      {key.replace(/_/g, " ").toUpperCase()}
                    </dt>
                    <dd className="text-sm text-gray-900 col-span-2">
                      {value}
                    </dd>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
