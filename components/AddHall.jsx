'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import { clearHallState, createHall } from '@/redux/slices/hallSlice';

const AddHall = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  const { loading, error, success } = useSelector((state) => state.hall);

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

  useEffect(() => {
    // Clear any previous success/error messages when component mounts
    dispatch(clearHallState());
  }, [dispatch]);

  useEffect(() => {
    // Redirect to hall list on successful creation
    if (success) {
      setTimeout(() => {
        router.push('/admin/hall');
      }, 1500);
    }
  }, [success, router]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name.includes('Fee') || name === 'seatRent' ? parseFloat(value) || 0 : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.hallFullName || !formData.hallCode) {
      return;
    }

    try {
      await dispatch(createHall(formData)).unwrap();
      // Reset form after successful submission
      setFormData({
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
    } catch (err) {
      console.error('Error creating hall:', err);
    }
  };

  const handleCancel = () => {
    router.push('/admin/hall');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-12">
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Add New Hall</h1>
            <p className="mt-2 text-gray-600">Create a new hall with complete fee structure</p>
          </div>
          <button
            onClick={handleCancel}
            className="px-6 py-2.5 bg-gray-500 text-white rounded-xl font-medium hover:bg-gray-600 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-gray-500/20"
          >
            Cancel
          </button>
        </div>

        {/* Success Message */}
        {success && (
          <div className="mb-6 p-6 bg-green-50 border border-green-200 rounded-2xl">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-green-800">Success</p>
                <p className="mt-1 text-sm text-green-700">{success} Redirecting to hall list...</p>
              </div>
            </div>
          </div>
        )}

        {/* Error Message */}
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
          <form onSubmit={handleSubmit} className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Hall Information */}
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 texbl">
                    Hall Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="hallFullName"
                    value={formData.hallFullName}
                    onChange={handleInputChange}
                    required
                    className="w-full text-black px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
                    placeholder="Enter hall full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Hall Code <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="hallCode"
                    value={formData.hallCode}
                    onChange={handleInputChange}
                    required
                    className="w-full text-black px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
                  >
                    <option value="">Select Hall Code</option>
                    <option value="BIJAY">BIJAY - Bijay Hall</option>
                    <option value="ZIA_ONE">ZIA_ONE - Zia Hall One</option>
                    <option value="ZIA_TWO">ZIA_TWO - Zia Hall Two</option>
                    <option value="KERAMAT_ALI">KERAMAT_ALI - Keramat Ali Hall</option>
                    <option value="SER_E_BANGLA">SER_E_BANGLA - Ser-e-Bangla Hall</option>
                    <option value="RABEYA_BOSHRI">RABEYA_BOSHRI - Rabeya Boshri Hall</option>
                    <option value="SUFIA_KAMAL">SUFIA_KAMAL - Sufia Kamal Hall</option>
                    <option value="JAHANGIR">JAHANGIR - Jahangir Hall</option>
                    <option value="RAZIA">RAZIA - Razia Hall</option>
                    <option value="TARABIBI">TARABIBI - Tarabibi Hall</option>
                  </select>
                </div>
              </div>

              {/* Fee Structure */}
              <div className="space-y-6">
                <div className="col-span-2">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Fee Structure (BDT)</h3>
                </div>
                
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
                    <div className="relative">
                      <span className="absolute left-4 top-3 text-gray-500 text-sm">৳</span>
                      <input
                        type="number"
                        name={feeField.name}
                        value={formData[feeField.name]}
                        onChange={handleInputChange}
                        step="0.01"
                        min="0"
                        className="w-full text-black pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
                        placeholder="0.00"
                      />
                    </div>
                  </div>
                ))}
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
                disabled={loading || !formData.hallFullName || !formData.hallCode}
                className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium shadow-lg hover:shadow-xl hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-4 focus:ring-indigo-500/20 transition-all duration-300"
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
                  'Create Hall'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddHall;