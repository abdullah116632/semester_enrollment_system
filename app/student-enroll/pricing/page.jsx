"use client";

import FacultyPricingCard from "@/components/FacultyPricingCard";
import HallPricingCard from "@/components/HallPricingCard";
import SemesterPricingCard from "@/components/SemesterPricingCard";
import { clearFacultyState, getFacultyByCode } from "@/redux/slices/facultySlice";
import { clearHallState, getHallByCode } from "@/redux/slices/hallSlice";
import { clearSemesterState, getSemesterByFacultyAndNumber } from "@/redux/slices/semesterSlice";
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { FaCheckCircle, FaArrowRight } from "react-icons/fa";
import { initiatePayment } from "@/redux/slices/paymentSlice";

const FeeBreakdownPage = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { student } = useSelector((state) => state.auth);
  const { selectedHall } = useSelector((state) => state.hall);
  const { selectedFaculty } = useSelector((state) => state.faculty);
  const { selectedSemester } = useSelector((state) => state.semester);

  console.log("student", student);
  console.log("faculty", selectedFaculty);
  console.log("hall", selectedHall);
  console.log("semester", selectedSemester);

  useEffect(() => {
    if (!student?.faculty || !student?.hall || !student?.semester) return;

    const fetchData = async () => {
      try {
        const [semesterRes, facultyRes, hallRes] = await Promise.all([
          dispatch(
            getSemesterByFacultyAndNumber({
              facultyCode: student.faculty,
              semesterNumber: student.semester,
            })
          ).unwrap(),
          dispatch(getFacultyByCode(student.faculty)).unwrap(),
          dispatch(getHallByCode(student.hall)).unwrap(),
        ]);

        console.log("Semester:", semesterRes);
        console.log("Faculty:", facultyRes);
        console.log("Hall:", hallRes);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();

    return () => {
      dispatch(clearSemesterState());
      dispatch(clearFacultyState());
      dispatch(clearHallState());
    };
  }, [dispatch, student]);

const handleProceedToPayment = async () => {
  try {
    const totalAmount = calculateTotalFees();

    const resultAction = await dispatch(
      initiatePayment({
        studentId: student?.studentId,
        amount: totalAmount,
        currency: "BDT",
        tranId: "TXN-" + Date.now(),
        custName: student?.fullName,
        custEmail: student?.email,
        custPhone: student?.phoneNumber,
      })
    ).unwrap(); // unwrap to catch success or error
    console.log(resultAction);
    if (resultAction?.url) {
      window.location.href = resultAction.url;
    } else {
      console.error("Payment initiation failed", resultAction);
    }
  } catch (err) {
    console.error("Error in payment:", err);
  }
};


  const calculateTotalFees = () => {
    const semesterTotal =
      (selectedSemester?.tuitionFee ?? 0) +
      (selectedSemester?.registrationFee ?? 0) +
      (selectedSemester?.admissionFee ?? 0) +
      (selectedSemester?.healthCareFee ?? 0) +
      (selectedSemester?.courseFee ?? 0) +
      (selectedSemester?.idCardFee ?? 0) +
      (selectedSemester?.libraryFee ?? 0) +
      (selectedSemester?.commonRoomFee ?? 0) +
      (selectedSemester?.laboratoryCautionFee ?? 0) +
      (selectedSemester?.libraryCautionFee ?? 0) +
      (selectedSemester?.libraryCardFee ?? 0) +
      (selectedSemester?.gamesSportsFee ?? 0) +
      (selectedSemester?.enrollmentFee ?? 0);

    const hallTotal =
      (selectedHall?.admissionOrReadmissionFee ?? 0) +
      (selectedHall?.hallUnionFee ?? 0) +
      (selectedHall?.hallFee ?? 0) +
      (selectedHall?.electricFee ?? 0) +
      (selectedHall?.sessionFee ?? 0) +
      (selectedHall?.seatRent ?? 0) +
      (selectedHall?.indoorGameFee ?? 0) +
      (selectedHall?.generatorFee ?? 0);

    const facultyTotal =
      (selectedFaculty?.facultyClubFee ?? 0) +
      (selectedFaculty?.facultyFee ?? 0) +
      (selectedFaculty?.otherFee ?? 0);

    return semesterTotal + hallTotal + facultyTotal;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 p-4 md:p-8">
      <div className="w-full max-w-7xl mx-auto">
        {!selectedFaculty || !selectedHall || !selectedSemester ? (
          <div className="flex items-center justify-center min-h-screen">
            <div className="text-center">
              <div className="inline-block mb-4">
                <div className="relative w-16 h-16">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-pink-600 rounded-full animate-spin opacity-75"></div>
                  <div className="absolute inset-1 bg-slate-900 rounded-full"></div>
                </div>
              </div>
              <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-400">
                Loading your fee details...
              </p>
              <p className="text-indigo-300 mt-2">Please wait while we fetch your information</p>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Header Section */}
            <div className="relative">
              <div className="bg-gradient-to-r from-cyan-500 via-teal-600 to-teal-900 rounded-2xl p-8 shadow-2xl">
                <div className="flex items-center space-x-3">
                  <FaCheckCircle className="text-white text-3xl" />
                  <div>
                    <h1 className="text-4xl font-bold text-white">Fee Breakdown</h1>
                    <p className="text-indigo-100 mt-2">
                      Review your semester, faculty, and hall fees before proceeding to payment
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <FacultyPricingCard selectedFaculty={selectedFaculty} />
              <HallPricingCard selectedHall={selectedHall} />
              <SemesterPricingCard selectedSemester={selectedSemester} />
            </div>

            {/* Summary and Payment Section */}
            <div className="bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden max-w-4xl mx-auto">
              <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-6">
                <h2 className="text-xl font-bold text-white">Payment Summary</h2>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  {/* Faculty Total */}
                  <div className="p-4 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-lg border border-indigo-100">
                    <p className="text-slate-600 text-xs font-medium mb-2">
                      Faculty Charges
                    </p>
                    <p className="text-2xl font-bold text-indigo-700">
                      ৳
                      {(
                        (selectedFaculty?.facultyClubFee ?? 0) +
                        (selectedFaculty?.facultyFee ?? 0) +
                        (selectedFaculty?.otherFee ?? 0)
                      ).toLocaleString("en-BD")}
                    </p>
                  </div>

                  {/* Hall Total */}
                  <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg border border-purple-100">
                    <p className="text-slate-600 text-xs font-medium mb-2">
                      Hall Charges
                    </p>
                    <p className="text-2xl font-bold text-purple-700">
                      ৳
                      {(
                        (selectedHall?.admissionOrReadmissionFee ?? 0) +
                        (selectedHall?.hallUnionFee ?? 0) +
                        (selectedHall?.hallFee ?? 0) +
                        (selectedHall?.electricFee ?? 0) +
                        (selectedHall?.sessionFee ?? 0) +
                        (selectedHall?.seatRent ?? 0) +
                        (selectedHall?.indoorGameFee ?? 0) +
                        (selectedHall?.generatorFee ?? 0)
                      ).toLocaleString("en-BD")}
                    </p>
                  </div>

                  {/* Semester Total */}
                  <div className="p-4 bg-gradient-to-br from-pink-50 to-rose-50 rounded-lg border border-pink-100">
                    <p className="text-slate-600 text-xs font-medium mb-2">
                      Semester Charges
                    </p>
                    <p className="text-2xl font-bold text-pink-700">
                      ৳
                      {(
                        (selectedSemester?.tuitionFee ?? 0) +
                        (selectedSemester?.registrationFee ?? 0) +
                        (selectedSemester?.admissionFee ?? 0) +
                        (selectedSemester?.healthCareFee ?? 0) +
                        (selectedSemester?.courseFee ?? 0) +
                        (selectedSemester?.idCardFee ?? 0) +
                        (selectedSemester?.libraryFee ?? 0) +
                        (selectedSemester?.commonRoomFee ?? 0) +
                        (selectedSemester?.laboratoryCautionFee ?? 0) +
                        (selectedSemester?.libraryCautionFee ?? 0) +
                        (selectedSemester?.libraryCardFee ?? 0) +
                        (selectedSemester?.gamesSportsFee ?? 0) +
                        (selectedSemester?.enrollmentFee ?? 0)
                      ).toLocaleString("en-BD")}
                    </p>
                  </div>
                </div>

                {/* Total Amount */}
                <div className="border-t border-slate-200 pt-6">
                  <div className="bg-gradient-to-br from-teal-900 via-teal-600 to-teal-900 p-6 rounded-lg shadow-lg">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                      <div>
                        <p className="text-indigo-100 text-sm font-medium mb-1">
                          Total Amount Due
                        </p>
                        <p className="text-4xl font-bold text-white">
                          ৳{calculateTotalFees().toLocaleString("en-BD")}
                        </p>
                      </div>
                      <button
                        onClick={handleProceedToPayment}
                        className="bg-white text-indigo-700 px-6 py-3 rounded-lg font-bold text-base flex items-center space-x-2 hover:bg-indigo-50 hover:scale-105 transition-all duration-300 shadow-lg cursor-pointer"
                      >
                        <span>Proceed to Payment</span>
                        <FaArrowRight className="text-base" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FeeBreakdownPage;