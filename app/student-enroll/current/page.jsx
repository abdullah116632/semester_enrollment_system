"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  getStudentCourses,
  clearCourseState,
} from "@/redux/slices/courseSlice"; // adjust path if needed

const AvailableCoursesPage = () => {
    const router = useRouter();
  const dispatch = useDispatch();

  const { courses, loading, error } = useSelector((state) => state.course);
  const { student } = useSelector((state) => state.auth);

  // Fetch courses when component mounts
  useEffect(() => {
    if (!student?.studentId) return; // Wait until student is loaded

    dispatch(getStudentCourses(student.studentId));

    return () => {
      dispatch(clearCourseState());
    };
  }, [dispatch, student]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Page Title & Message */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-700 mb-4">
            Course Enrollment
          </h1>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl max-w-3xl mx-auto">
            <p className="text-lg md:text-xl text-gray-700 font-medium">
              Here are{" "}
              <span className="text-indigo-600 font-bold">
                all the courses available
              </span>{" "}
              for your{" "}
              <span className="text-purple-600 font-bold">
                current semester
              </span>
              .
            </p>
            <p className="text-gray-600 mt-3">
              Review the list and select the courses you want to enroll in.
            </p>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600 mb-4"></div>
            <p className="text-gray-600 text-lg">
              Loading available courses...
            </p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="text-center py-20">
            <div className="bg-red-50 border border-red-200 rounded-2xl p-8 max-w-md mx-auto">
              <div className="text-red-600 text-5xl mb-4">Warning</div>
              <p className="text-red-700 font-semibold text-lg">
                Failed to load courses
              </p>
              <p className="text-gray-600 mt-2">{error}</p>
            </div>
          </div>
        )}

        {/* Courses List */}
        {!loading && !error && courses.length > 0 && (
          <>
            {/* Total Count */}
            <div className="text-center mb-8">
              <span className="inline-block px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-lg font-bold rounded-full shadow-lg">
                {courses.length} Course{courses.length > 1 ? "s" : ""} Available
                for Enrollment
              </span>
            </div>

            {/* Responsive Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {courses.map((course) => (
                <div
                  key={course.courseId}
                  className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-indigo-300"
                >
                  {/* Course Header */}
                  <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6 text-white">
                    <h3 className="text-2xl font-bold tracking-wider">
                      {course.courseCode}
                    </h3>
                    <p className="text-indigo-100 text-sm mt-1 opacity-90">
                      {course.semester?.semesterName || "Current Semester"}
                      {course.semester?.year && ` • ${course.semester.year}`}
                    </p>
                  </div>

                  {/* Course Body */}
                  <div className="p-6">
                    <h4 className="text-xl font-semibold text-gray-800 mb-3 line-clamp-2">
                      {course.courseTitle}
                    </h4>

                    <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                          <span className="text-indigo-700 font-bold text-sm">
                            Clock
                          </span>
                        </div>
                        <div>
                          <p className="text-gray-600 text-sm">Credit Hours</p>
                          <p className="font-bold text-gray-800">
                            {course.creditHour}
                          </p>
                        </div>
                      </div>

                      <button className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-full hover:from-indigo-700 hover:to-purple-700 transition shadow-md hover:shadow-lg transform hover:scale-105">
                        Enroll Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* NEW: Proceed to Enrollment Button */}
            <div className="text-center mt-16">
              <button
                onClick={() => router.push("/student-enroll/pricing")}
                className="px-12 py-5 bg-gradient-to-r from-green-600 to-emerald-600 text-white text-xl font-bold rounded-full shadow-2xl hover:from-green-700 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300 flex items-center gap-3 mx-auto cursor-pointer"
              >
                <span>Proceed to Enrollment</span>
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </button>

              <p className="text-gray-600 mt-4 text-sm">
                Click here after selecting your courses to complete enrollment
              </p>
            </div>
          </>
        )}

        {/* Empty State */}
        {!loading && !error && courses.length === 0 && (
          <div className="text-center py-20">
            <div className="text-9xl mb-6 text-gray-200">Book Closed</div>
            <h3 className="text-3xl font-bold text-gray-700 mb-4">
              No Courses Available Yet
            </h3>
            <p className="text-gray-600 text-lg max-w-md mx-auto">
              Courses for the current semester have not been published yet.
              Please check back later.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AvailableCoursesPage;
