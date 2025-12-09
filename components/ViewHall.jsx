'use client';

import { useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import { clearHallState, getHallById } from '@/redux/slices/hallSlice';


const ViewHall = () => {
  const router = useRouter();
  const params = useParams();
  const dispatch = useDispatch();

  const { selectedHall, loading, error } = useSelector((state) => state.hall);
  const hallId = params.hallId;

  useEffect(() => {
    if (hallId) {
      dispatch(getHallById(hallId));
    }

    return () => {
      dispatch(clearHallState());
    };
  }, [dispatch, hallId]);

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

  const handleEdit = () => {
    router.push(`/admin/hall/${hallId}/edit`);
  };

  const handleBackToList = () => {
    router.push('/admin/hall');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading hall details...</p>
        </div>
      </div>
    );
  }

  if (!selectedHall) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center py-12">
        <div className="text-center">
          <div className="text-gray-400 text-6xl mb-6">🏛️</div>
          <p className="text-2xl font-semibold text-gray-600 mb-2">Hall not found</p>
          <p className="text-gray-500">The requested hall could not be found.</p>
          <button
            onClick={handleBackToList}
            className="mt-6 px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-all duration-300"
          >
            Back to Hall List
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
            <h1 className="text-3xl font-bold text-gray-900">Hall Details</h1>
            <p className="mt-2 text-gray-600">View detailed information for {selectedHall.hallFullName}</p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={handleBackToList}
              className="px-6 py-2.5 bg-gray-500 text-white rounded-xl font-medium hover:bg-gray-600 transition-all duration-300 cursor-pointer"
            >
              Back to List
            </button>
            <button
              onClick={handleEdit}
              className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium shadow-lg hover:shadow-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 cursor-pointer"
            >
              Edit Hall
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
              {/* Hall Information */}
              <div>
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl px-8 py-6 mb-8">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
                        {/* <span className="text-2xl font-bold text-white">{selectedHall.hallCode}</span> */}
                      </div>
                    </div>
                    <div className="ml-6">
                      <h2 className="text-2xl font-bold text-white">{selectedHall.hallFullName}</h2>
                      {/* <p className="text-indigo-100 mt-1">Hall Code: {selectedHall.hallCode}</p> */}
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">Fee Summary</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between py-2 border-b border-gray-100">
                          <span className="text-sm text-gray-600">Total Fee</span>
                          <span className="font-semibold text-gray-900">
                            {formatCurrency(getTotalFee(selectedHall))}
                          </span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-gray-100">
                          <span className="text-sm text-gray-600">Seat Rent</span>
                          <span className="font-semibold text-gray-900">
                            {formatCurrency(selectedHall.seatRent)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Fee Structure Details */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Fee Structure</h3>
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { name: 'Admission/Readmission Fee', value: selectedHall.admissionOrReadmissionFee },
                    { name: 'Hall Union Fee', value: selectedHall.hallUnionFee },
                    { name: 'Hall Fee', value: selectedHall.hallFee },
                    { name: 'Electric Fee', value: selectedHall.electricFee },
                    { name: 'Session Fee', value: selectedHall.sessionFee },
                    { name: 'Seat Rent', value: selectedHall.seatRent },
                    { name: 'Indoor Game Fee', value: selectedHall.indoorGameFee },
                    { name: 'Generator Fee', value: selectedHall.generatorFee },
                  ].map((fee) => (
                    <div key={fee.name} className="bg-gray-50 rounded-xl p-6">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">{fee.name}</span>
                        <span className="text-lg font-semibold text-gray-900">
                          {formatCurrency(fee.value)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewHall;