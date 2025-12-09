'use client';

import { useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import { getSemestersByFacultyId, clearSemesterState } from '@/redux/slices/semesterSlice';
import { ChevronRight, Plus, ArrowLeft } from 'lucide-react';

const SemestersList = () => {
  const router = useRouter();
  const params = useParams();
  const dispatch = useDispatch();

  const facultyId = params.facultyId;
  const { semesters, loading, error } = useSelector((state) => state.semester);

  useEffect(() => {
    if (facultyId) {
      dispatch(getSemestersByFacultyId(facultyId));
    }
    return () => {
      dispatch(clearSemesterState());
    };
  }, [dispatch, facultyId]);

  const handleEditSemester = (semesterId) => {
    router.push(`/admin/faculty/${facultyId}/semesters/${semesterId}/edit`);
  };

  const handleViewCourses = (semesterId) => {
    router.push(`/admin/faculty/${facultyId}/semesters/${semesterId}/courses`);
  };

  const handleBackToFaculty = () => {
    router.push(`/admin/faculty/${facultyId}`);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-BD', {
      style: 'currency',
      currency: 'BDT',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-orange-200 border-t-orange-500 mx-auto mb-6"></div>
          <p className="text-orange-700 font-medium text-lg">Loading semesters...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <button
                  onClick={handleBackToFaculty}
                  className="p-2 hover:bg-orange-100 rounded-lg transition-colors duration-200 text-orange-600"
                  aria-label="Go back"
                >
                  <ArrowLeft size={24} />
                </button>
                <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-rose-600">
                  Semesters
                </h1>
              </div>
              <p className="text-gray-600 ml-14 text-lg">Manage and view all semesters for this faculty</p>
            </div>
            <button
              onClick={() => router.push(`/admin/faculty/${facultyId}/semesters/add`)}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-rose-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:from-orange-600 hover:to-rose-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 cursor-pointer whitespace-nowrap"
            >
              <Plus size={20} />
              New Semester
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-8 p-4 bg-gradient-to-r from-red-50 to-rose-50 border-l-4 border-red-500 rounded-lg">
            <p className="text-red-700 font-medium">{error}</p>
          </div>
        )}

        {/* Empty State */}
        {semesters.length === 0 && !loading && (
          <div className="text-center py-24">
            <div className="mx-auto max-w-md">
              <div className="text-8xl mb-6 opacity-20">📚</div>
              <p className="text-3xl font-bold text-gray-800 mb-2">No Semesters Yet</p>
              <p className="text-gray-600 mb-8">
                Get started by creating your first semester for this faculty.
              </p>
              <button
                onClick={() => router.push(`/admin/faculty/${facultyId}/semesters/add`)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-rose-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
              >
                <Plus size={20} />
                Create First Semester
              </button>
            </div>
          </div>
        )}

        {/* Semesters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {semesters.map((semester) => (
            <div
              key={semester.semesterId}
              className="group bg-gradient-to-br from-amber-50 to-orange-50 shadow-md hover:shadow-2xl border-2 border-orange-200 overflow-hidden transition-all duration-300 hover:border-orange-400 hover:-translate-y-1"
            >
              {/* Card Header */}
              <div className="bg-gradient-to-r from-orange-100 to-rose-100 px-6 py-4 border-b-2 border-orange-300">
                <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-rose-600">
                  Semester {semester.semesterNumber}
                </h3>
              </div>

              {/* Card Body */}
              <div className="p-6">
                {/* Overview Section */}
                <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-4 mb-6 border border-amber-100">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600 font-medium">Courses</p>
                      <p className="text-2xl font-bold text-orange-600 mt-1">{semester.numberOfCourses}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 font-medium">Total Credit</p>
                      <p className="text-2xl font-bold text-rose-600 mt-1">{semester.totalCredit}</p>
                    </div>
                  </div>
                </div>

                {/* Fee Details */}
                <div className="mb-6">
                  <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span className="w-1 h-6 bg-gradient-to-b from-orange-500 to-rose-500 rounded-full"></span>
                    Fee Breakdown
                  </h4>
                  
                  <div className="space-y-3">
                    <FeeRow label="Tuition" amount={semester.tuitionFee} />
                    <FeeRow label="Registration" amount={semester.registrationFee} />
                    <FeeRow label="Admission" amount={semester.admissionFee} />
                    <FeeRow label="Health Care" amount={semester.healthCareFee} />
                    <FeeRow label="Course" amount={semester.courseFee} />
                    <FeeRow label="ID Card" amount={semester.idCardFee} />
                    <FeeRow label="Library" amount={semester.libraryFee} />
                    <FeeRow label="Common Room" amount={semester.commonRoomFee} />
                    <FeeRow label="Lab Caution" amount={semester.laboratoryCautionFee} />
                    <FeeRow label="Library Caution" amount={semester.libraryCautionFee} />
                    <FeeRow label="Library Card" amount={semester.libraryCardFee} />
                    <FeeRow label="Games & Sports" amount={semester.gamesSportsFee} />
                    <FeeRow label="Enrollment" amount={semester.enrollmentFee} />
                  </div>
                </div>
              </div>

              {/* Card Footer - Actions */}
              <div className="border-t-2 border-orange-200 p-4 bg-orange-50 flex gap-3">
                <button
                  onClick={() => handleEditSemester(semester.semesterId)}
                  className="flex-1 bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white font-semibold py-2.5 px-4 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md active:scale-95"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleViewCourses(semester.semesterId)}
                  className="flex-1 bg-gradient-to-r from-amber-100 to-orange-100 border-2 border-amber-300 hover:border-orange-400 text-amber-900 hover:text-orange-900 font-semibold py-2.5 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 hover:from-amber-200 hover:to-orange-200 active:scale-95"
                >
                  Courses
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Helper component for fee rows
const FeeRow = ({ label, amount }) => (
  <div className="flex justify-between items-center py-2 px-3 rounded-lg hover:bg-gray-50 transition-colors">
    <span className="text-sm text-gray-600">{label}</span>
    <span className="font-semibold text-gray-900 text-sm">৳ {(amount || 0).toLocaleString('en-BD')}</span>
  </div>
);

export default SemestersList;