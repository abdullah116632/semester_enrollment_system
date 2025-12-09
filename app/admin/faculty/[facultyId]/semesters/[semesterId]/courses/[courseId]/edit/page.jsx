'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import { getCourseById, updateCourse, clearCourseState } from '@/redux/slices/courseSlice';

const EditCourse = () => {
  const router = useRouter();
  const params = useParams();
  const dispatch = useDispatch();

  const facultyId = params.facultyId;
  const semesterId = params.semesterId;
  const courseId = params.courseId;

  const { selectedCourse, loading, error, success } = useSelector((state) => state.course);


  const [formData, setFormData] = useState({
    courseCode: '',
    courseTitle: '',
    creditHour: 1,
  });


  // Fetch course on mount
  useEffect(() => {
    if (courseId) {
      dispatch(getCourseById(courseId));
    }
  }, [dispatch, courseId]);

  // Populate form when data is loaded
  useEffect(() => {
    if (selectedCourse) {
      setFormData({
        courseCode: selectedCourse.courseCode || '',
        courseTitle: selectedCourse.courseTitle || '',
        creditHour: selectedCourse.creditHour || 1,
      });
    }
  }, [selectedCourse]);

  // Cleanup
  useEffect(() => {
    return () => {
      dispatch(clearCourseState());
    };
  }, [dispatch]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'creditHour' ? (parseInt(value) || 1) : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.courseCode.trim() || !formData.courseTitle.trim()) return;
    if (formData.creditHour < 1 || formData.creditHour > 5) return;

    const updatedData = {
      semesterId,
      ...formData
    };

    try {
        console.log(updatedData)
      await dispatch(updateCourse({courseId, updatedData})).unwrap();
      router.push(`/admin/faculty/${facultyId}/semesters/${semesterId}/courses`);
    } catch (err) {
      console.error('Update failed:', err);
    }
  };

  const handleCancel = () => {
    router.push(`/admin/faculty/${facultyId}/semesters/${semesterId}/courses`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-12">
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Edit Course</h1>
            <p className="mt-2 text-gray-600">Update course details</p>
          </div>
          <button
            onClick={handleCancel}
            className="px-6 py-2.5 bg-gray-500 text-white rounded-xl font-medium hover:bg-gray-600 transition-all duration-300 cursor-pointer"
          >
            Cancel
          </button>
        </div>

        {loading && (
          <div className="mb-6 p-6 bg-blue-50 border border-blue-200 rounded-2xl text-blue-800">
            Loading course details...
          </div>
        )}

        {error && (
          <div className="mb-6 p-6 bg-red-50 border border-red-200 rounded-2xl">
            <div className="flex items-center text-red-800">
              <svg className="h-5 w-5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <div>
                <p className="font-medium">Error</p>
                <p className="text-sm">{error}</p>
              </div>
            </div>
          </div>
        )}

        {success && (
          <div className="mb-6 p-6 bg-green-50 border border-green-200 rounded-2xl text-green-800">
            <div className="flex items-center">
              <svg className="h-5 w-5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Course updated successfully! Redirecting...
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <form onSubmit={handleSubmit} className="p-8">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Course Code <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="courseCode"
                  value={formData.courseCode}
                  onChange={handleInputChange}
                  required
                  maxLength={20}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-black"
                  placeholder="e.g., CSE301"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Course Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="courseTitle"
                  value={formData.courseTitle}
                  onChange={handleInputChange}
                  required
                  maxLength={150}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-black"
                  placeholder="Enter full course title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Credit Hour <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="creditHour"
                  value={formData.creditHour}
                  onChange={handleInputChange}
                  min="1"
                  max="5"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-black"
                  placeholder="1 to 5"
                />
                <p className="mt-1 text-xs text-gray-500">Enter a value between 1 and 5</p>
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
                disabled={loading || !formData.courseCode.trim() || !formData.courseTitle.trim() || formData.creditHour < 1 || formData.creditHour > 5}
                className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium shadow-lg hover:shadow-xl hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 cursor-pointer cursor-pointer"
              >
                {loading ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Updating...
                  </span>
                ) : (
                  'Update Course'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditCourse;