'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import { clearSemesterState, createSemester } from '@/redux/slices/semesterSlice';

const AddSemester = () => {
  const router = useRouter();
  const params = useParams();
  const dispatch = useDispatch();

  const facultyId = params.facultyId;
  const { loading, error, success } = useSelector((state) => state.semester);

  const [formData, setFormData] = useState({
    semesterNumber: 1,
    numberOfCourses: 0,
    totalCredit: 0,
    tuitionFee: 0,
    registrationFee: 0,
    admissionFee: 0,
    healthCareFee: 0,
    courseFee: 0,
    idCardFee: 0,
    libraryFee: 0,
    commonRoomFee: 0,
    laboratoryCautionFee: 0,
    libraryCautionFee: 0,
    libraryCardFee: 0,
    gamesSportsFee: 0,
    enrollmentFee: 0,
  });

  useEffect(() => {
    dispatch(clearSemesterState());
  }, [dispatch]);

  useEffect(() => {
    if (success) {
      setTimeout(() => {
        router.push(`/admin/faculty/${facultyId}/semesters`);
      }, 1500);
    }
  }, [success, router, facultyId]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: ['semesterNumber', 'numberOfCourses', 'totalCredit'].includes(name) 
        ? parseInt(value) || 0 
        : parseFloat(value) || 0
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.semesterNumber || formData.semesterNumber < 1 || formData.semesterNumber > 8) {
      return;
    }

    const semesterData = {
      facultyId: facultyId,
      ...formData
    };

    try {
      await dispatch(createSemester(semesterData)).unwrap();
      setFormData({
        semesterNumber: 1,
        numberOfCourses: 0,
        totalCredit: 0,
        tuitionFee: 0,
        registrationFee: 0,
        admissionFee: 0,
        healthCareFee: 0,
        courseFee: 0,
        idCardFee: 0,
        libraryFee: 0,
        commonRoomFee: 0,
        laboratoryCautionFee: 0,
        libraryCautionFee: 0,
        libraryCardFee: 0,
        gamesSportsFee: 0,
        enrollmentFee: 0,
      });
    } catch (err) {
      console.error('Error creating semester:', err);
    }
  };

  const handleCancel = () => {
    router.push(`/admin/faculty/${facultyId}/semesters`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-12">
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Add New Semester</h1>
            <p className="mt-2 text-gray-600">Create a new semester for this faculty</p>
          </div>
          <button
            onClick={handleCancel}
            className="px-6 py-2.5 bg-gray-500 text-white rounded-xl font-medium hover:bg-gray-600 transition-all duration-300 cursor-pointer"
          >
            Cancel
          </button>
        </div>

        {success && (
          <div className="mb-6 p-6 bg-green-50 border border-green-200 rounded-2xl">
            <div className="flex items-center">
              <svg className="h-5 w-5 text-green-400 mr-3" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <div>
                <p className="text-sm font-medium text-green-800">Success</p>
                <p className="mt-1 text-sm text-green-700">{success} Redirecting to semesters list...</p>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="mb-6 p-6 bg-red-50 border border-red-200 rounded-2xl">
            <div className="flex items-center">
              <svg className="h-5 w-5 text-red-400 mr-3" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <div>
                <p className="text-sm font-medium text-red-800">Error</p>
                <p className="mt-1 text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <form onSubmit={handleSubmit} className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Left Column */}
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Semester Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    name="semesterNumber"
                    value={formData.semesterNumber}
                    onChange={handleInputChange}
                    min="1"
                    max="8"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-black"
                    placeholder="1-8"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Number of Courses
                  </label>
                  <input
                    type="number"
                    name="numberOfCourses"
                    value={formData.numberOfCourses}
                    onChange={handleInputChange}
                    min="0"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-black"
                    placeholder="0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Total Credit
                  </label>
                  <input
                    type="number"
                    name="totalCredit"
                    value={formData.totalCredit}
                    onChange={handleInputChange}
                    min="0"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-black"
                    placeholder="0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tuition Fee
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-gray-500 text-sm">৳</span>
                    <input
                      type="number"
                      name="tuitionFee"
                      value={formData.tuitionFee}
                      onChange={handleInputChange}
                      step="0.01"
                      min="0"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-black"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Registration Fee
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-gray-500 text-sm">৳</span>
                    <input
                      type="number"
                      name="registrationFee"
                      value={formData.registrationFee}
                      onChange={handleInputChange}
                      step="0.01"
                      min="0"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-black"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Admission Fee
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-gray-500 text-sm">৳</span>
                    <input
                      type="number"
                      name="admissionFee"
                      value={formData.admissionFee}
                      onChange={handleInputChange}
                      step="0.01"
                      min="0"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-black"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Health Care Fee
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-gray-500 text-sm">৳</span>
                    <input
                      type="number"
                      name="healthCareFee"
                      value={formData.healthCareFee}
                      onChange={handleInputChange}
                      step="0.01"
                      min="0"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-black"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Course Fee
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-gray-500 text-sm">৳</span>
                    <input
                      type="number"
                      name="courseFee"
                      value={formData.courseFee}
                      onChange={handleInputChange}
                      step="0.01"
                      min="0"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-black"
                      placeholder="0.00"
                    />
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                <div className="pt-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Additional Fees (BDT)</h3>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ID Card Fee
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-gray-500 text-sm">৳</span>
                    <input
                      type="number"
                      name="idCardFee"
                      value={formData.idCardFee}
                      onChange={handleInputChange}
                      step="0.01"
                      min="0"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-black"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Library Fee
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-gray-500 text-sm">৳</span>
                    <input
                      type="number"
                      name="libraryFee"
                      value={formData.libraryFee}
                      onChange={handleInputChange}
                      step="0.01"
                      min="0"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-black"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Common Room Fee
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-gray-500 text-sm">৳</span>
                    <input
                      type="number"
                      name="commonRoomFee"
                      value={formData.commonRoomFee}
                      onChange={handleInputChange}
                      step="0.01"
                      min="0"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-black"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Laboratory Caution Fee
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-gray-500 text-sm">৳</span>
                    <input
                      type="number"
                      name="laboratoryCautionFee"
                      value={formData.laboratoryCautionFee}
                      onChange={handleInputChange}
                      step="0.01"
                      min="0"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-black"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Library Caution Fee
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-gray-500 text-sm">৳</span>
                    <input
                      type="number"
                      name="libraryCautionFee"
                      value={formData.libraryCautionFee}
                      onChange={handleInputChange}
                      step="0.01"
                      min="0"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-black"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Library Card Fee
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-gray-500 text-sm">৳</span>
                    <input
                      type="number"
                      name="libraryCardFee"
                      value={formData.libraryCardFee}
                      onChange={handleInputChange}
                      step="0.01"
                      min="0"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-black"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Games & Sports Fee
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-gray-500 text-sm">৳</span>
                    <input
                      type="number"
                      name="gamesSportsFee"
                      value={formData.gamesSportsFee}
                      onChange={handleInputChange}
                      step="0.01"
                      min="0"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-black"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Enrollment Fee
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-gray-500 text-sm">৳</span>
                    <input
                      type="number"
                      name="enrollmentFee"
                      value={formData.enrollmentFee}
                      onChange={handleInputChange}
                      step="0.01"
                      min="0"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-black"
                      placeholder="0.00"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 flex justify-end space-x-4">
              <button
                type="button"
                onClick={handleCancel}
                className="px-8 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-all duration-200 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading || !formData.semesterNumber}
                className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium shadow-lg hover:shadow-xl hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 cursor-pointer"
              >
                {loading ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Creating...
                  </span>
                ) : (
                  'Create Semester'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddSemester;