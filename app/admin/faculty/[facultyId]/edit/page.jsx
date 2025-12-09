'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import { getFacultyById, updateFaculty, clearFacultyState } from '@/redux/slices/facultySlice';

const EditFaculty = () => {
  const router = useRouter();
  const params = useParams();
  const dispatch = useDispatch();

  const { selectedFaculty, loading, error, success } = useSelector((state) => state.faculty);

  const [formData, setFormData] = useState({
    facultyName: '',
    facultyCode: '',
    numberOfDepartments: 0,
    numberOfClassrooms: 0,
    deanName: '',
    numberOfTeachers: 0,
    facultyClubFee: 0,
    facultyFee: 0,
    otherFee: 0,
  });

  const facultyId = params.facultyId;

  useEffect(() => {
    if (facultyId) {
      dispatch(getFacultyById(facultyId));
    }
  }, [dispatch, facultyId]);

  useEffect(() => {
    if (selectedFaculty) {
      setFormData({
        facultyName: selectedFaculty.facultyName || '',
        facultyCode: selectedFaculty.facultyCode || '',
        numberOfDepartments: selectedFaculty.numberOfDepartments || 0,
        numberOfClassrooms: selectedFaculty.numberOfClassrooms || 0,
        deanName: selectedFaculty.deanName || '',
        numberOfTeachers: selectedFaculty.numberOfTeachers || 0,
        facultyClubFee: selectedFaculty.facultyClubFee || 0,
        facultyFee: selectedFaculty.facultyFee || 0,
        otherFee: selectedFaculty.otherFee || 0,
      });
    }
  }, [selectedFaculty]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: ['numberOfDepartments', 'numberOfClassrooms', 'numberOfTeachers', 'facultyClubFee', 'facultyFee', 'otherFee'].includes(name) 
        ? parseInt(value) || 0 
        : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const facultyData = {
      facultyId: facultyId,
      ...formData
    };

    try {
      await dispatch(updateFaculty(facultyData)).unwrap();
      router.push('/admin/faculty');
    } catch (err) {
      console.error('Error updating faculty:', err);
    }
  };

  const handleCancel = () => {
    router.push('/admin/faculty');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-12">
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Edit Faculty</h1>
            <p className="mt-2 text-gray-600">Update the faculty information</p>
          </div>
          <button
            onClick={handleCancel}
            className="px-6 py-2.5 bg-gray-500 text-white rounded-xl font-medium hover:bg-gray-600 transition-all duration-300 cursor-pointer"
          >
            Cancel
          </button>
        </div>

        {error && (
          <div className="mb-6 p-6 bg-red-50 border border-red-200 rounded-2xl">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        {success && (
          <div className="mb-6 p-6 bg-green-50 border border-green-200 rounded-2xl">
            <p className="text-green-800">{success}</p>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <form onSubmit={handleSubmit} className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Left Column */}
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Faculty Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="facultyName"
                    value={formData.facultyName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-black"
                    placeholder="Enter faculty name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Faculty Code <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="facultyCode"
                    value={formData.facultyCode}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-black"
                  >
                    <option value="">Select Faculty Code</option>
                    <option value="CSE">CSE</option>
                    <option value="BBA">BBA</option>
                    <option value="ESDM">ESDM</option>
                    <option value="NFS">NFS</option>
                    <option value="LAW">LAW</option>
                    <option value="AGRI">AGRI</option>
                    <option value="FISHERIES">FISHERIES</option>
                    <option value="ASVM">ASVM</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Dean Name
                  </label>
                  <input
                    type="text"
                    name="deanName"
                    value={formData.deanName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border text-black border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
                    placeholder="Enter dean name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Number of Departments
                  </label>
                  <input
                    type="number"
                    name="numberOfDepartments"
                    value={formData.numberOfDepartments}
                    onChange={handleInputChange}
                    min="0"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-black"
                    placeholder="0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Number of Classrooms
                  </label>
                  <input
                    type="number"
                    name="numberOfClassrooms"
                    value={formData.numberOfClassrooms}
                    onChange={handleInputChange}
                    min="0"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-black"
                    placeholder="0"
                  />
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Number of Teachers
                  </label>
                  <input
                    type="number"
                    name="numberOfTeachers"
                    value={formData.numberOfTeachers}
                    onChange={handleInputChange}
                    min="0"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-black"
                    placeholder="0"
                  />
                </div>

                <div className="pt-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Fee Structure (BDT)</h3>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Faculty Club Fee
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-gray-500 text-sm">৳</span>
                    <input
                      type="number"
                      name="facultyClubFee"
                      value={formData.facultyClubFee}
                      onChange={handleInputChange}
                      step="0.01"
                      min="0"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-black"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Faculty Fee
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-gray-500 text-sm">৳</span>
                    <input
                      type="number"
                      name="facultyFee"
                      value={formData.facultyFee}
                      onChange={handleInputChange}
                      step="0.01"
                      min="0"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-black"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Other Fee
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-gray-500 text-sm">৳</span>
                    <input
                      type="number"
                      name="otherFee"
                      value={formData.otherFee}
                      onChange={handleInputChange}
                      step="0.01"
                      min="0"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-black"
                      placeholder="0.00"
                    />
                  </div>
                </div>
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
                disabled={loading}
                className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium shadow-lg hover:shadow-xl hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 cursor-pointer"
              >
                {loading ? 'Updating...' : 'Update Faculty'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditFaculty;