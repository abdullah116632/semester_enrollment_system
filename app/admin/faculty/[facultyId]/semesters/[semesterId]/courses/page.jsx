'use client';

import { useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import { getCoursesBySemesterId, clearCourseState, deleteCourse } from '@/redux/slices/courseSlice';

const CoursesList = () => {
  const router = useRouter();
  const params = useParams();
  const dispatch = useDispatch();

  const facultyId = params.facultyId;
  const semesterId = params.semesterId;
  const { courses, loading, error } = useSelector((state) => state.course);

  console.log(courses)

  useEffect(() => {
    if (semesterId) {
      dispatch(getCoursesBySemesterId(semesterId));
    }
    return () => {
      dispatch(clearCourseState());
    };
  }, [dispatch, semesterId]);

  const handleAddCourse = () => {
    router.push(`/admin/faculty/${facultyId}/semesters/${semesterId}/courses/add`);
  };

  const handleEditCourse = (courseId) => {
    router.push(`/admin/faculty/${facultyId}/semesters/${semesterId}/courses/${courseId}/edit`);
  };

  const handleDeleteCourse = (courseId) => {
    if (confirm('Are you sure you want to delete this course?')) {
      dispatch(deleteCourse(courseId)).then(() => {
        dispatch(getCoursesBySemesterId(semesterId)); // Refresh the list after deletion
      });
    }
  };

  const handleBackToSemesters = () => {
    router.push(`/admin/faculty/${facultyId}/semesters`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading courses...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-10">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Courses in Semester</h1>
            <p className="mt-2 text-gray-600">View and manage all courses for this semester</p>
          </div>
          <div className="flex gap-4 mt-6 sm:mt-0">
            <button
              onClick={handleBackToSemesters}
              className="px-6 py-3 bg-gray-500 text-white rounded-xl font-medium hover:bg-gray-600 transition-all duration-300 cursor-pointer"
            >
              Back to Semesters
            </button>
            <button
              onClick={handleAddCourse}
              disabled={loading}
              className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 cursor-pointer"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add New Course
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-6 bg-red-50 border border-red-200 rounded-2xl">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gradient-to-r from-indigo-600 to-purple-600">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white uppercase tracking-wider">
                    Course Code
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white uppercase tracking-wider">
                    Course Title
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white uppercase tracking-wider">
                    Credit Hour
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-white uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {courses.map((course) => (
                  <tr key={course.courseId} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {course.courseCode}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {course.courseTitle}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {course.creditHour}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-4">
                      <button
                        onClick={() => handleEditCourse(course.courseId)}
                        className="text-indigo-600 hover:text-indigo-900 font-medium transition-colors duration-200 cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteCourse(course.courseId)}
                        className="text-red-600 hover:text-red-900 font-medium transition-colors duration-200 cursor-pointer"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {courses.length === 0 && !loading && (
          <div className="text-center py-20">
            <div className="mx-auto max-w-md">
              <div className="text-gray-400 text-6xl mb-6">📚</div>
              <p className="text-2xl font-semibold text-gray-600 mb-2">No courses found</p>
              <p className="text-gray-500">
                There are currently no courses for this semester. Click "Add New Course" to create one.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CoursesList;