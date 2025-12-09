"use client";

import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerStudent } from "@/redux/slices/authSlice";

const StudentRegisterForm = () => {
  const dispatch = useDispatch();
  const { loading, error, success } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    universityId: "",
    registrationNumber: "",
    fullName: "",
    phoneNumber: "",
    email: "",
    semester: 1,
    session: "",
    faculty: "",
    hall: "",
    password: "",
    confirmPassword: "",
    imageUrl: null,
  });

  const [validationErrors, setValidationErrors] = useState({});
  const [previewImage, setPreviewImage] = useState(null);

  // ------------------------
  // ENUM OPTIONS — EXACT MATCH WITH DATABASE
  // ------------------------
  const faculties = [
    "CSE",
    "BBA",
    "ESDM",
    "NFS",
    "LAW",
    "AGRI",
    "FISHERIES",
    "ASVM",
  ];

  const halls = [
    "BIJAY",
    "ZIA_ONE",
    "ZIA_TWO",
    "KERAMAT_ALI",
    "SER_E_BANGLA",
    "RABEYA_BOSHRI",
    "SUFIA_KAMAL",
    "JAHANGIR",
    "RAZIA",
    "TARABIBI",
  ];

  // ------------------------
  // VALIDATION
  // ------------------------
  const validateForm = () => {
    const errors = {};

    if (!formData.universityId.trim())
      errors.universityId = "University ID is required";

    if (!formData.registrationNumber.trim())
      errors.registrationNumber = "Registration number is required";

    if (!formData.fullName.trim())
      errors.fullName = "Full name is required";

    if (!formData.phoneNumber.trim())
      errors.phoneNumber = "Phone number is required";

    if (!/^\d{10,}$/.test(formData.phoneNumber))
      errors.phoneNumber = "Phone number must be at least 10 digits";

    if (!formData.email.trim()) errors.email = "Email is required";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      errors.email = "Invalid email format";

    if (formData.semester < 1 || formData.semester > 8)
      errors.semester = "Semester must be between 1 and 8";

    if (!formData.session.trim()) errors.session = "Session is required";

    if (!/^\d{4}-\d{4}$/.test(formData.session))
      errors.session = "Session must be YYYY-YYYY";

    if (!formData.faculty) errors.faculty = "Faculty is required";

    if (!formData.hall) errors.hall = "Hall is required";

    if (!formData.password) errors.password = "Password is required";

    if (formData.password.length < 6)
      errors.password = "Password must be at least 6 characters";

    if (formData.password !== formData.confirmPassword)
      errors.confirmPassword = "Passwords do not match";

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // ------------------------
  // FORM CHANGE HANDLERS
  // ------------------------
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "semester" ? Number(value) : value,
    }));

    if (validationErrors[name]) {
      setValidationErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData((prev) => ({ ...prev, imageUrl: file }));

      const reader = new FileReader();
      reader.onloadend = () => setPreviewImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  // ------------------------
  // SUBMIT FORM
  // ------------------------
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const submitData = new FormData();
    Object.keys(formData).forEach((key) => {
      if (formData[key] !== null) {
        submitData.append(key, formData[key]);
      }
    });

    dispatch(registerStudent(submitData));
  };

  const handleReset = () => {
    setFormData({
      universityId: "",
      registrationNumber: "",
      fullName: "",
      phoneNumber: "",
      email: "",
      semester: 1,
      session: "",
      faculty: "",
      hall: "",
      password: "",
      confirmPassword: "",
      imageUrl: null,
    });

    setPreviewImage(null);
    setValidationErrors({});
  };

  // ------------------------
  // UI
  // ------------------------
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Student Registration
        </h1>
        <p className="text-gray-600 mb-6">
          Fill in all the details below to register
        </p>

        {/* ERROR */}
        {error && (
          <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        {/* SUCCESS */}
        {success && (
          <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
            Registration successful!
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* University ID */}
          <div>
            <label className="block font-semibold mb-1 text-black">University ID *</label>
            <input
              type="text"
              name="universityId"
              value={formData.universityId}
              onChange={handleInputChange}
              className="w-full p-3 border rounded-lg text-black"
            />
            {validationErrors.universityId && (
              <p className="text-red-500 text-sm">
                {validationErrors.universityId}
              </p>
            )}
          </div>

          {/* Registration Number */}
          <div>
            <label className="block font-semibold mb-1 text-black">Registration Number *</label>
            <input
              type="text"
              name="registrationNumber"
              value={formData.registrationNumber}
              onChange={handleInputChange}
              className="w-full p-3 border rounded-lg text-black"
            />
            {validationErrors.registrationNumber && (
              <p className="text-red-500 text-sm">
                {validationErrors.registrationNumber}
              </p>
            )}
          </div>

          {/* Full Name */}
          <div>
            <label className="block font-semibold mb-1 text-black">Full Name *</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              className="w-full p-3 border rounded-lg text-black"
            />
            {validationErrors.fullName && (
              <p className="text-red-500 text-sm">
                {validationErrors.fullName}
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label className="block font-semibold mb-1 text-black">Phone Number *</label>
            <input
              type="text"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleInputChange}
              className="w-full p-3 border rounded-lg text-black"
            />
            {validationErrors.phoneNumber && (
              <p className="text-red-500 text-sm">
                {validationErrors.phoneNumber}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block font-semibold mb-1 text-black">Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full p-3 border rounded-lg text-black"
            />
            {validationErrors.email && (
              <p className="text-red-500 text-sm">{validationErrors.email}</p>
            )}
          </div>

          {/* Semester */}
          {/* <div>
            <label className="block font-semibold mb-1 text-black">Semester *</label>
            <input
              type="number"
              name="semester"
              value={formData.semester}
              onChange={handleInputChange}
              min="1"
              max="8"
              className="w-full p-3 border rounded-lg text-black"
            />
            {validationErrors.semester && (
              <p className="text-red-500 text-sm">
                {validationErrors.semester}
              </p>
            )}
          </div> */}

          {/* Session */}
          <div>
            <label className="block font-semibold mb-1 text-black">Session (YYYY-YYYY) *</label>
            <input
              type="text"
              name="session"
              value={formData.session}
              onChange={handleInputChange}
              className="w-full p-3 border rounded-lg text-black"
            />
            {validationErrors.session && (
              <p className="text-red-500 text-sm">{validationErrors.session}</p>
            )}
          </div>

          {/* Faculty ENUM */}
          <div>
            <label className="block font-semibold mb-1 text-black">Faculty *</label>
            <select
              name="faculty"
              value={formData.faculty}
              onChange={handleInputChange}
              className="w-full p-3 border rounded-lg bg-white text-black"
            >
              <option value="">Select Faculty</option>
              {faculties.map((faculty) => (
                <option key={faculty} value={faculty}>
                  {faculty}
                </option>
              ))}
            </select>
            {validationErrors.faculty && (
              <p className="text-red-500 text-sm">
                {validationErrors.faculty}
              </p>
            )}
          </div>

          {/* Hall ENUM */}
          <div>
            <label className="block font-semibold mb-1 text-black">Hall *</label>
            <select
              name="hall"
              value={formData.hall}
              onChange={handleInputChange}
              className="w-full p-3 border rounded-lg bg-white text-black"
            >
              <option value="">Select Hall</option>
              {halls.map((hall) => (
                <option key={hall} value={hall}>
                  {hall}
                </option>
              ))}
            </select>
            {validationErrors.hall && (
              <p className="text-red-500 text-sm">{validationErrors.hall}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block font-semibold mb-1 text-black">Password *</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className="w-full p-3 border rounded-lg text-black"
            />
            {validationErrors.password && (
              <p className="text-red-500 text-sm">
                {validationErrors.password}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block font-semibold mb-1 text-black">Confirm Password *</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              className="w-full p-3 border rounded-lg text-black"
            />
            {validationErrors.confirmPassword && (
              <p className="text-red-500 text-sm">
                {validationErrors.confirmPassword}
              </p>
            )}
          </div>

          {/* Profile Image Upload */}
          <div>
            <label className="block font-semibold mb-1 text-black">Profile Image *</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full p-3 border rounded-lg text-black"
            />

            {previewImage && (
              <img
                src={previewImage}
                alt="Preview"
                className="w-28 h-28 rounded-full mt-2 object-cover border"
              />
            )}
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg cursor-pointer"
            >
              {loading ? "Registering..." : "Register"}
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-3 rounded-lg cursor-pointer"
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentRegisterForm;
