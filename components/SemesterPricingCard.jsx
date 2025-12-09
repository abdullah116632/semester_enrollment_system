import FeeRow from "./FeeRow";
import { FaGraduationCap, FaBook, FaCreditCard } from "react-icons/fa";

function SemesterPricingCard({ selectedSemester }) {
  // Calculate total semester fees
  const semesterTotal =
    (selectedSemester.tuitionFee ?? 0) +
    (selectedSemester.registrationFee ?? 0) +
    (selectedSemester.admissionFee ?? 0) +
    (selectedSemester.healthCareFee ?? 0) +
    (selectedSemester.courseFee ?? 0) +
    (selectedSemester.idCardFee ?? 0) +
    (selectedSemester.libraryFee ?? 0) +
    (selectedSemester.commonRoomFee ?? 0) +
    (selectedSemester.laboratoryCautionFee ?? 0) +
    (selectedSemester.libraryCautionFee ?? 0) +
    (selectedSemester.libraryCardFee ?? 0) +
    (selectedSemester.gamesSportsFee ?? 0) +
    (selectedSemester.enrollmentFee ?? 0);

  return (
    <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden hover:shadow-3xl transition-shadow duration-300">
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white opacity-5 rounded-full -mr-20 -mt-20"></div>
        <div className="flex items-center space-x-3 relative z-10">
          <div className="bg-opacity-20 p-3 rounded-lg backdrop-blur-sm">
            <FaGraduationCap className="text-white text-4xl" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-white">Semester Details</h2>
            <p className="text-pink-100 text-sm mt-1">Complete fee breakdown</p>
          </div>
        </div>
      </div>

      {/* Content - Single Column */}
      <div className="p-8 space-y-8">
        {/* Section 1: Semester Information */}
        <div>
          <h3 className="text-lg font-bold text-slate-800 mb-5 pb-3 border-b-2 border-indigo-200 flex items-center">
            <FaBook className="mr-3 text-indigo-600" />
            Semester Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl border border-indigo-100 hover:border-indigo-300 transition-all">
              <span className="font-medium text-slate-600 text-sm block mb-2">
                Semester Number
              </span>
              <span className="font-bold text-2xl text-indigo-700">
                {selectedSemester.semesterNumber}
              </span>
            </div>

            <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-100 hover:border-purple-300 transition-all">
              <span className="font-medium text-slate-600 text-sm block mb-2">
                Number of Courses
              </span>
              <span className="font-bold text-2xl text-purple-700">
                {selectedSemester.numberOfCourses}
              </span>
            </div>

            <div className="p-4 bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl border border-pink-100 hover:border-pink-300 transition-all">
              <span className="font-medium text-slate-600 text-sm block mb-2">
                Total Credits
              </span>
              <span className="font-bold text-2xl text-pink-700">
                {selectedSemester.totalCredit}
              </span>
            </div>
          </div>
        </div>

        {/* Section 2: All Fees */}
        <div>
          <h3 className="text-lg font-bold text-slate-800 mb-5 pb-3 border-b-2 border-indigo-200 flex items-center">
            <FaCreditCard className="mr-3 text-indigo-600" />
            Fee Breakdown
          </h3>

          <div className="space-y-3 bg-gradient-to-b from-purple-200 to-rose-200 p-6 rounded-xl">
            {/* All fees in single column */}
            <FeeRow
              label="Tuition Fee"
              amount={selectedSemester.tuitionFee ?? 0}
            />
            <FeeRow
              label="Registration Fee"
              amount={selectedSemester.registrationFee ?? 0}
            />
            <FeeRow
              label="Admission Fee"
              amount={selectedSemester.admissionFee ?? 0}
            />
            <FeeRow
              label="Health Care Fee"
              amount={selectedSemester.healthCareFee ?? 0}
            />
            <FeeRow
              label="Course Fee"
              amount={selectedSemester.courseFee ?? 0}
            />
            <FeeRow
              label="ID Card Fee"
              amount={selectedSemester.idCardFee ?? 0}
            />
            <FeeRow
              label="Library Fee"
              amount={selectedSemester.libraryFee ?? 0}
            />
            <FeeRow
              label="Common Room Fee"
              amount={selectedSemester.commonRoomFee ?? 0}
            />
            <FeeRow
              label="Laboratory Caution Fee"
              amount={selectedSemester.laboratoryCautionFee ?? 0}
            />
            <FeeRow
              label="Library Caution Fee"
              amount={selectedSemester.libraryCautionFee ?? 0}
            />
            <FeeRow
              label="Library Card Fee"
              amount={selectedSemester.libraryCardFee ?? 0}
            />
            <FeeRow
              label="Games & Sports Fee"
              amount={selectedSemester.gamesSportsFee ?? 0}
            />
            <FeeRow
              label="Enrollment Fee"
              amount={selectedSemester.enrollmentFee ?? 0}
            />
          </div>
        </div>

        {/* Section 3: Total Fees - Always at the very bottom */}
        <div className="mt-auto pt-6 border-t-2 border-slate-200">
          <div className="bg-gradient-to-br from-teal-900 via-teal-600 to-teal-900 p-8 rounded-2xl shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white opacity-10 rounded-full -ml-12 -mb-12"></div>

            <div className="relative z-10">
              <h4 className="text-xl font-bold text-white">
                Total Semester Fees
              </h4>
              <p className="text-indigo-100 text-sm my-1 font-medium">
                All academic and facility charges included
              </p>
              <p className="text-4xl font-bold text-white">
                ৳{semesterTotal.toLocaleString("en-BD")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SemesterPricingCard;
