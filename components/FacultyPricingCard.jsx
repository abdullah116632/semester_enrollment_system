import FeeRow from "./FeeRow";
import { FaUniversity, FaCreditCard } from "react-icons/fa";

function FacultyPricingCard({ selectedFaculty }) {
  const facultyTotal =
    (selectedFaculty.facultyClubFee ?? 0) +
    (selectedFaculty.facultyFee ?? 0) +
    (selectedFaculty.otherFee ?? 0);

  return (
    <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden hover:shadow-3xl transition-shadow duration-300 flex flex-col h-full">
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white opacity-5 rounded-full -mr-20 -mt-20"></div>
        <div className="flex items-center space-x-3 relative z-10">
          <div className="bg-opacity-20 p-3 rounded-lg backdrop-blur-sm">
            <FaUniversity className="text-white text-4xl" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-white">Faculty Details</h2>
            <p className="text-pink-100 text-sm mt-1">Academic fee breakdown</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 space-y-8 flex-1 flex flex-col">
        {/* Faculty Information Section */}
        <div>
          <h3 className="text-lg font-bold text-slate-800 mb-5 pb-3 border-b-2 border-indigo-200 flex items-center">
            <FaUniversity className="mr-3 text-indigo-600" />
            Faculty Information
          </h3>
          <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-100 hover:border-purple-300 transition-all">
              <span className="font-medium text-slate-600 text-sm block mb-2">
                Full Name
              </span>
              <span className="font-bold text-lg text-purple-700">
                {selectedFaculty.facultyName}
              </span>
            </div>
            <div className="p-4 my-5 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-100 hover:border-purple-300 transition-all">
              <span className="font-medium text-slate-600 text-sm block mb-2">
                Dean Sir Name
              </span>
              <span className="font-bold text-lg text-purple-700">
                {selectedFaculty.deanName ?? "N/A"}
              </span>
            </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl border border-indigo-100 hover:border-indigo-300 transition-all">
              <span className="font-medium text-slate-600 text-sm block mb-2">
                Faculty Code
              </span>
              <span className="font-bold text-lg text-indigo-700">
                {selectedFaculty.facultyCode}
              </span>
            </div>

            

            <div className="p-4 bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl border border-pink-100 hover:border-pink-300 transition-all">
              <span className="font-medium text-slate-600 text-sm block mb-2">
                Number of Departments
              </span>
              <span className="font-bold text-lg text-pink-700">
                {selectedFaculty.numberOfDepartments}
              </span>
            </div>

            <div className="p-4 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl border border-indigo-100 hover:border-indigo-300 transition-all">
              <span className="font-medium text-slate-600 text-sm block mb-2">
                Number of Classrooms
              </span>
              <span className="font-bold text-lg text-indigo-700">
                {selectedFaculty.numberOfClassrooms}
              </span>
            </div>

            

            <div className="p-4 bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl border border-pink-100 hover:border-pink-300 transition-all">
              <span className="font-medium text-slate-600 text-sm block mb-2">
                Number of Teachers
              </span>
              <span className="font-bold text-lg text-pink-700">
                {selectedFaculty.numberOfTeachers}
              </span>
            </div>
          </div>
        </div>

        {/* Fees Section */}
        <div className="flex-1">
          <h3 className="text-lg font-bold text-slate-800 mb-5 pb-3 border-b-2 border-indigo-200 flex items-center">
            <FaCreditCard className="mr-3 text-indigo-600" />
            Fee Breakdown
          </h3>

          <div className="space-y-3 bg-gradient-to-b from-purple-200 to-rose-200 p-6 rounded-xl">
            <FeeRow
              label="Faculty Club"
              amount={selectedFaculty.facultyClubFee ?? 0}
            />
            <FeeRow label="Faculty" amount={selectedFaculty.facultyFee ?? 0} />
            <FeeRow label="Other" amount={selectedFaculty.otherFee ?? 0} />
          </div>
        </div>

        {/* Total Fees Section */}
        <div className="mt-auto pt-6 border-t-2 border-slate-200">
          <div className="bg-gradient-to-br from-teal-900 via-teal-600 to-teal-900 p-8 rounded-2xl shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white opacity-10 rounded-full -ml-12 -mb-12"></div>

            <div className="relative z-10">
              <h4 className="text-xl font-bold text-white">
                Total Faculty Fees
              </h4>
              <p className="text-indigo-100 text-sm my-1 font-medium">
                All academic charges included
              </p>
              <p className="text-4xl font-bold text-white">
                ৳{facultyTotal.toLocaleString("en-BD")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FacultyPricingCard;