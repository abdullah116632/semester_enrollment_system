'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import { getAllFaculties, clearFacultyState } from '@/redux/slices/facultySlice';

const FacultyManagement = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  
  // Updated to use the correct state structure: allFaculties instead of faculties
  const { allFaculties, loading, error } = useSelector((state) => state.faculty);

  useEffect(() => {
    dispatch(getAllFaculties());
    return () => {
      dispatch(clearFacultyState());
    };
  }, [dispatch]);

  const getTotalFee = (faculty) => {
    return faculty.facultyClubFee + faculty.facultyFee + faculty.otherFee;
  };

  const handleViewFaculty = (facultyId) => {
    router.push(`/admin/faculty/${facultyId}`);
  };

  const handleEditFaculty = (facultyId) => {
    router.push(`/admin/faculty/${facultyId}/edit`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-10">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Faculty Management</h1>
            <p className="mt-2 text-gray-600">View and manage all available faculties</p>
          </div>
          <button
            onClick={() => router.push('/admin/faculty/add')}
            disabled={loading}
            className="mt-6 sm:mt-0 inline-flex items-center px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 cursor-pointer"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add New Faculty
          </button>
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
                    Faculty Code
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white uppercase tracking-wider">
                    Faculty Name
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white uppercase tracking-wider">
                    Dean Name
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white uppercase tracking-wider">
                    Departments
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white uppercase tracking-wider">
                    Total Fee
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-white uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {allFaculties.map((faculty) => (
                  <tr key={faculty.facultyId} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {faculty.facultyCode}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {faculty.facultyName}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {faculty.deanName || 'Not Assigned'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {faculty.numberOfDepartments}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                      {new Intl.NumberFormat('en-BD', {
                        style: 'currency',
                        currency: 'BDT',
                        minimumFractionDigits: 2,
                      }).format(getTotalFee(faculty))}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-4">
                      <button
                        onClick={() => handleViewFaculty(faculty.facultyId)}
                        className="text-indigo-600 hover:text-indigo-900 font-medium transition-colors duration-200 cursor-pointer"
                      >
                        View
                      </button>
                      <button
                        onClick={() => handleEditFaculty(faculty.facultyId)}
                        className="text-indigo-600 hover:text-indigo-900 font-medium transition-colors duration-200 cursor-pointer"
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {allFaculties.length === 0 && !loading && (
          <div className="text-center py-20">
            <div className="mx-auto max-w-md">
              <div className="text-gray-400 text-6xl mb-6">🏫</div>
              <p className="text-2xl font-semibold text-gray-600 mb-2">No faculties available</p>
              <p className="text-gray-500">
                There are currently no faculties in the system. Click the "Add New Faculty" button to create your first faculty.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FacultyManagement;