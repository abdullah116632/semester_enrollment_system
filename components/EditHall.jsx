'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import { getHallById, updateHall } from '@/redux/slices/hallSlice';

const EditHall = () => {
  const router = useRouter();
  const params = useParams();
  const dispatch = useDispatch();

  const { selectedHall, loading, error, success } = useSelector((state) => state.hall);

  const [formData, setFormData] = useState({
    hallFullName: '',
    hallCode: '',
    admissionOrReadmissionFee: 0,
    hallUnionFee: 0,
    hallFee: 0,
    electricFee: 0,
    sessionFee: 0,
    seatRent: 0,
    indoorGameFee: 0,
    generatorFee: 0,
  });

  const hallId = params.hallId;

  useEffect(() => {
    if (hallId) {
      dispatch(getHallById(hallId));
    }
  }, [dispatch, hallId]);

  useEffect(() => {
    if (selectedHall) {
      setFormData({
        hallFullName: selectedHall.hallFullName || '',
        hallCode: selectedHall.hallCode || '',
        admissionOrReadmissionFee: selectedHall.admissionOrReadmissionFee || 0,
        hallUnionFee: selectedHall.hallUnionFee || 0,
        hallFee: selectedHall.hallFee || 0,
        electricFee: selectedHall.electricFee || 0,
        sessionFee: selectedHall.sessionFee || 0,
        seatRent: selectedHall.seatRent || 0,
        indoorGameFee: selectedHall.indoorGameFee || 0,
        generatorFee: selectedHall.generatorFee || 0,
      });
    }
  }, [selectedHall]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name.includes('Fee') || name === 'seatRent' ? parseFloat(value) || 0 : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const hallData = {
      hallId: hallId,
      ...formData
    };

    try {
      await dispatch(updateHall(hallData)).unwrap();
      router.push('/admin/hall');
    } catch (err) {
      console.error('Error updating hall:', err);
    }
  };

  const handleCancel = () => {
    router.push('/admin/hall');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Edit Hall</h1>
            <p className="mt-2 text-gray-600">Update the hall information</p>
          </div>
          <button
            onClick={handleCancel}
            className="px-6 py-2.5 bg-gray-500 text-white rounded-xl font-medium hover:bg-gray-600 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-gray-500/20 cursor-pointer"
          >
            Cancel
          </button>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl">
            <p className="text-green-800">{success}</p>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <form onSubmit={handleSubmit} className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Hall Information */}
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Hall Full Name *
                  </label>
                  <input
                    type="text"
                    name="hallFullName"
                    value={formData.hallFullName}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter hall full name"
                    className="w-full text-black px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 placeholder-black"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Hall Code *
                  </label>
                  <select
                    name="hallCode"
                    value={formData.hallCode}
                    onChange={handleInputChange}
                    required
                    className="w-full text-black px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 placeholder-black"
                  >
                    <option value="">Select Hall Code</option>
                    <option value="BIJAY">Bijay</option>
                    <option value="ZIA_ONE">Zia One</option>
                    <option value="ZIA_TWO">Zia Two</option>
                    <option value="KERAMAT_ALI">Keramat Ali</option>
                    <option value="SER_E_BANGLA">Ser-e-Bangla</option>
                    <option value="RABEYA_BOSHRI">Rabeya Boshri</option>
                    <option value="SUFIA_KAMAL">Sufia Kamal</option>
                    <option value="JAHANGIR">Jahangir</option>
                    <option value="RAZIA">Razia</option>
                    <option value="TARABIBI">Tarabibi</option>
                  </select>
                </div>
              </div>

              {/* Fee Structure */}
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Fee Structure</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { name: 'admissionOrReadmissionFee', label: 'Admission/Readmission Fee' },
                    { name: 'hallUnionFee', label: 'Hall Union Fee' },
                    { name: 'hallFee', label: 'Hall Fee' },
                    { name: 'electricFee', label: 'Electric Fee' },
                    { name: 'sessionFee', label: 'Session Fee' },
                    { name: 'seatRent', label: 'Seat Rent' },
                    { name: 'indoorGameFee', label: 'Indoor Game Fee' },
                    { name: 'generatorFee', label: 'Generator Fee' }
                  ].map((feeField) => (
                    <div key={feeField.name}>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {feeField.label}
                      </label>
                      <input
                        type="number"
                        name={feeField.name}
                        value={formData[feeField.name]}
                        onChange={handleInputChange}
                        step="0.01"
                        min="0"
                        placeholder="0.00"
                        className="w-full text-black px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 placeholder-black"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-10 flex justify-end space-x-4">
              <button
                type="button"
                onClick={handleCancel}
                className="px-8 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-all duration-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium shadow-lg hover:shadow-xl hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-4 focus:ring-indigo-500/20 transition-all duration-300 cursor-pointer"
              >
                {loading ? 'Updating...' : 'Update Hall'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditHall;
