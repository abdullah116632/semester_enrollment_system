import FeeRow from "./FeeRow";
import { FaBuilding, FaCreditCard } from "react-icons/fa";

function HallPricingCard({ selectedHall }) {
  const hallTotal =
    (selectedHall.admissionOrReadmissionFee ?? 0) +
    (selectedHall.hallUnionFee ?? 0) +
    (selectedHall.hallFee ?? 0) +
    (selectedHall.electricFee ?? 0) +
    (selectedHall.sessionFee ?? 0) +
    (selectedHall.seatRent ?? 0) +
    (selectedHall.indoorGameFee ?? 0) +
    (selectedHall.generatorFee ?? 0);

  return (
    <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden hover:shadow-3xl transition-shadow duration-300 flex flex-col h-full">
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white opacity-5 rounded-full -mr-20 -mt-20"></div>
        <div className="flex items-center space-x-3 relative z-10">
          <div className="bg-opacity-20 p-3 rounded-lg backdrop-blur-sm">
            <FaBuilding className="text-white text-4xl" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-white">Hall Details</h2>
            <p className="text-pink-100 text-sm mt-1">Residence fee breakdown</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 space-y-8 flex-1 flex flex-col">
        {/* Hall Information Section */}
        <div>
          <h3 className="text-lg font-bold text-slate-800 mb-5 pb-3 border-b-2 border-indigo-200 flex items-center">
            <FaBuilding className="mr-3 text-indigo-600" />
            Hall Information
          </h3>
          <div className="flex flex-col gap-4">
            <div className="p-4 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl border border-indigo-100 hover:border-indigo-300 transition-all">
              <span className="font-medium text-slate-600 text-sm block mb-2">
                Hall Full Name
              </span>
              <span className="font-bold text-lg text-indigo-700">
                {selectedHall.hallFullName}
              </span>
            </div>

            <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-100 hover:border-purple-300 transition-all">
              <span className="font-medium text-slate-600 text-sm block mb-2">
                Hall Code
              </span>
              <span className="font-bold text-lg text-purple-700">
                {selectedHall.hallCode}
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
              label="Admission/Readmission"
              amount={selectedHall.admissionOrReadmissionFee ?? 0}
            />
            <FeeRow label="Hall Union" amount={selectedHall.hallUnionFee ?? 0} />
            <FeeRow label="Hall" amount={selectedHall.hallFee ?? 0} />
            <FeeRow label="Electric" amount={selectedHall.electricFee ?? 0} />
            <FeeRow label="Session" amount={selectedHall.sessionFee ?? 0} />
            <FeeRow label="Seat Rent" amount={selectedHall.seatRent ?? 0} />
            <FeeRow
              label="Indoor Game"
              amount={selectedHall.indoorGameFee ?? 0}
            />
            <FeeRow label="Generator" amount={selectedHall.generatorFee ?? 0} />
          </div>
        </div>

        {/* Total Fees Section */}
        <div className="mt-auto pt-6 border-t-2 border-slate-200">
          <div className="bg-gradient-to-br from-teal-900 via-teal-600 to-teal-900 p-8 rounded-2xl shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white opacity-10 rounded-full -ml-12 -mb-12"></div>

            <div className="relative z-10">
              <h4 className="text-xl font-bold text-white">
                Total Hall Fees
              </h4>
              <p className="text-indigo-100 text-sm my-1 font-medium">
                All residence charges included
              </p>
              <p className="text-4xl font-bold text-white">
                ৳{hallTotal.toLocaleString("en-BD")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HallPricingCard;