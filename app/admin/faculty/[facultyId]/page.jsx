'use client';

import { useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import { clearFacultyState, getFacultyById } from '@/redux/slices/facultySlice';


const ViewFaculty = () => {
  const router = useRouter();
  const params = useParams();
  const dispatch = useDispatch();

  const { selectedFaculty, loading, error } = useSelector((state) => state.faculty);
  const facultyId = params.facultyId;

  useEffect(() => {
    if (facultyId) {
      dispatch(getFacultyById(facultyId));
    }

    return () => {
      dispatch(clearFacultyState());
    };
  }, [dispatch, facultyId]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-BD', {
      style: 'currency',
      currency: 'BDT',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const getTotalFee = (faculty) => {
    return faculty.facultyClubFee + faculty.facultyFee + faculty.otherFee;
  };

  const handleEdit = () => {
    router.push(`/admin/faculty/${facultyId}/edit`);
  };

  const handleBackToList = () => {
    router.push('/admin/faculty');
  };

  const handleViewSemesters = () => {
    router.push(`/admin/faculty/${facultyId}/semesters`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading faculty details...</p>
        </div>
      </div>
    );
  }

  if (!selectedFaculty) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center py-12">
        <div className="text-center">
          <div className="text-gray-400 text-6xl mb-6">🏫</div>
          <p className="text-2xl font-semibold text-gray-600 mb-2">Faculty not found</p>
          <p className="text-gray-500">The requested faculty could not be found.</p>
          <button
            onClick={handleBackToList}
            className="mt-6 px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-all duration-300"
          >
            Back to Faculty List
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Faculty Details</h1>
            <p className="mt-2 text-gray-600">View detailed information for {selectedFaculty.facultyName}</p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={handleBackToList}
              className="px-6 py-2.5 bg-gray-500 text-white rounded-xl font-medium hover:bg-gray-600 transition-all duration-300 cursor-pointer"
            >
              Back to List
            </button>
            <button
              onClick={handleViewSemesters}
              className="px-6 py-2.5 bg-linear-to-r from-teal-700 to-emerald-900 text-white rounded-xl font-medium hover:from-emerald-600 hover:to-emerald-700 transition-all duration-300 cursor-pointer"
            >
              View Semesters
            </button>
            <button
              onClick={handleEdit}
              className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-medium shadow-lg hover:shadow-xl hover:from-emerald-600 hover:to-emerald-700 transition-all duration-300 cursor-pointer"
            >
              Edit Faculty
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-8 p-6 bg-red-50 border border-red-200 rounded-2xl">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Faculty Information */}
              <div>
                <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-xl px-8 py-6 mb-8">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
                        <span className="text-2xl font-bold text-white">{selectedFaculty.facultyCode}</span>
                      </div>
                    </div>
                    <div className="ml-6">
                      <h2 className="text-2xl font-bold text-white">{selectedFaculty.facultyName}</h2>
                      <p className="text-indigo-100 mt-1">Faculty Code: {selectedFaculty.facultyCode}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">General Information</h3>
                  <div className="grid grid-cols-2 gap-8">
                    <div>
                      <div className="text-sm text-gray-600">Dean Name</div>
                      <div className="font-semibold text-gray-900">{selectedFaculty.deanName || 'Not Assigned'}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Number of Departments</div>
                      <div className="font-semibold text-gray-900">{selectedFaculty.numberOfDepartments}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Number of Classrooms</div>
                      <div className="font-semibold text-gray-900">{selectedFaculty.numberOfClassrooms}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Number of Teachers</div>
                      <div className="font-semibold text-gray-900">{selectedFaculty.numberOfTeachers}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Fee Structure Details */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Fee Structure</h3>
                <div className="space-y-4">
                  <div className="flex justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-700">Faculty Club Fee</span>
                    <span className="font-medium text-gray-900">{formatCurrency(selectedFaculty.facultyClubFee)}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-700">Faculty Fee</span>
                    <span className="font-medium text-gray-900">{formatCurrency(selectedFaculty.facultyFee)}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-700">Other Fee</span>
                    <span className="font-medium text-gray-900">{formatCurrency(selectedFaculty.otherFee)}</span>
                  </div>
                  <div className="flex justify-between py-3 font-semibold text-gray-900">
                    <span>Total Fee</span>
                    <span>{formatCurrency(getTotalFee(selectedFaculty))}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewFaculty;