'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import { clearHallState, getAllHalls } from '@/redux/slices/hallSlice';


const HallManagement = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  // Get state from Redux store
  const { halls, loading, error } = useSelector((state) => state.hall);

  useEffect(() => {
    // Fetch all halls when component mounts
    dispatch(getAllHalls());

    // Cleanup function to clear any previous state
    return () => {
      dispatch(clearHallState());
    };
  }, [dispatch]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-BD', {
      style: 'currency',
      currency: 'BDT',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const getTotalFee = (hall) => {
    return [
      hall.admissionOrReadmissionFee,
      hall.hallUnionFee,
      hall.hallFee,
      hall.electricFee,
      hall.sessionFee,
      hall.seatRent,
      hall.indoorGameFee,
      hall.generatorFee
    ].reduce((sum, fee) => sum + fee, 0);
  };

  const handleViewHall = (hallId) => {
    router.push(`/admin/hall/${hallId}`);
  };

  const handleEditHall = (hallId) => {
    router.push(`/admin/hall/${hallId}/edit`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-10">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Hall Management</h1>
            <p className="mt-2 text-gray-600">View and manage all available halls</p>
          </div>
          <button
            onClick={() => router.push('/admin/hall/add')}
            disabled={loading}
            className="mt-6 sm:mt-0 inline-flex items-center px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 cursor-pointer"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add New Hall
          </button>
        </div>

        {error && (
          <div className="mb-6 p-6 bg-red-50 border border-red-200 rounded-2xl">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-red-800">Error</p>
                <p className="mt-1 text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gradient-to-r from-indigo-600 to-purple-600">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white uppercase tracking-wider">
                    Hall Code
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white uppercase tracking-wider">
                    Hall Name
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white uppercase tracking-wider">
                    Total Fee
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white uppercase tracking-wider">
                    Seat Rent
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-white uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {halls.map((hall) => (
                  <tr key={hall.hallId} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {hall.hallCode}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {hall.hallFullName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <span className="font-semibold">
                        {formatCurrency(getTotalFee(hall))}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatCurrency(hall.seatRent)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-4">
                      <button
                        onClick={() => handleViewHall(hall.hallId)}
                        className="text-indigo-600 hover:text-indigo-900 font-medium transition-colors duration-200 cursor-pointer"
                      >
                        View
                      </button>
                      <button
                        onClick={() => handleEditHall(hall.hallId)}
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

        {halls.length === 0 && !loading && (
          <div className="text-center py-20">
            <div className="mx-auto max-w-md">
              <div className="text-gray-400 text-6xl mb-6">🏛️</div>
              <p className="text-2xl font-semibold text-gray-600 mb-2">No halls available</p>
              <p className="text-gray-500">
                There are currently no halls in the system. Click the "Add New Hall" button to create your first hall.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HallManagement;