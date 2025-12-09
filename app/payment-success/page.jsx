"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchEnrollmentByStudentId } from "@/redux/slices/enrollmentSlice";
import { jsPDF } from "jspdf";
import { FaDownload, FaCheckCircle, FaHome, FaUser, FaCreditCard } from "react-icons/fa";
import Link from "next/link";
import generatePDF from "@/utils/generatePdf";

const PaymentSuccessPage = () => {
  const dispatch = useDispatch();
  const { student } = useSelector((state) => state.auth);
  const studentId = student?.studentId;
  const { enrollment, loading, error } = useSelector(
    (state) => state.enrollment
  );

  useEffect(() => {
    if (studentId) {
      dispatch(fetchEnrollmentByStudentId(studentId));
    }
  }, [dispatch, studentId]);


  if (loading)
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex justify-center items-center p-4">
        <div className="text-center">
          <div className="inline-block mb-4">
            <div className="relative w-16 h-16">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full animate-spin opacity-75"></div>
              <div className="absolute inset-1 bg-slate-800 rounded-full"></div>
            </div>
          </div>
          <p className="text-xl font-semibold text-emerald-400">
            Processing your payment...
          </p>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex justify-center items-center p-4">
        <div className="bg-red-900 border border-red-700 rounded-xl p-8 max-w-md text-center">
          <p className="text-red-200 text-lg font-medium">{error}</p>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 flex flex-col justify-center items-center p-4 md:p-6 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-4000"></div>

      <div className="w-full max-w-2xl relative z-0">
        {/* Success Card */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100">
          {/* Header with gradient */}
          <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 p-8 text-center relative overflow-hidden">
            <div className="absolute z-0 top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -mr-16 -mt-16"></div>
            <div className="relative z-10">
              <div className="inline-block mb-4 animate-bounce">
                <FaCheckCircle className="text-white text-6xl drop-shadow-lg" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                Payment Successful!
              </h1>
              <p className="text-emerald-100 text-lg">
                Your enrollment has been confirmed
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 md:p-8 space-y-6">
            {enrollment && student && (
              <>
                {/* Student Information Section */}
                <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-6 border border-slate-200">
                  <div className="flex items-center space-x-3 mb-5">
                    <div className="bg-emerald-100 p-3 rounded-lg">
                      <FaUser className="text-emerald-600 text-xl" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-800">
                      Student Information
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InfoItem
                      label="University ID"
                      value={student.universityId}
                    />
                    <InfoItem
                      label="Registration Number"
                      value={student.registrationNumber}
                    />
                    <InfoItem label="Full Name" value={student.fullName} />
                    <InfoItem label="Email" value={student.email} />
                    <InfoItem label="Phone" value={student.phoneNumber} />
                    <InfoItem label="Semester" value={student.semester} />
                    <InfoItem label="Session" value={student.session} />
                    <InfoItem label="Faculty" value={student.faculty} />
                  </div>
                </div>

                {/* Payment Details Section */}
                <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 border border-emerald-200">
                  <div className="flex items-center space-x-3 mb-5">
                    <div className="bg-emerald-100 p-3 rounded-lg">
                      <FaCreditCard className="text-emerald-600 text-xl" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-800">
                      Payment Details
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InfoItem
                      label="Transaction ID"
                      value={enrollment.transactionId}
                      highlight
                    />
                    <div className="md:col-span-1">
                      <p className="text-sm font-medium text-slate-600 mb-1">
                        Total Amount
                      </p>
                      <p className="text-2xl font-bold text-emerald-600">
                        ৳{enrollment.totalAmount.toLocaleString("en-BD")}
                      </p>
                    </div>
                    <InfoItem
                      label="Request Time"
                      value={new Date(
                        enrollment.requestTime
                      ).toLocaleString()}
                    />
                    <InfoItem
                      label="Payment Status"
                      value={enrollment.isPaid ? "✓ Paid" : "Pending"}
                      highlight={enrollment.isPaid}
                    />
                    {enrollment.paymentVerifiedAt && (
                      <InfoItem
                        label="Payment Verified"
                        value={new Date(
                          enrollment.paymentVerifiedAt
                        ).toLocaleString()}
                      />
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                  <button
                    onClick={() => generatePDF(student, enrollment)}
                    className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-6 py-3 rounded-xl font-semibold flex items-center justify-center space-x-2 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 md:col-span-2 cursor-pointer"
                  >
                    <FaDownload className="text-lg" />
                    <span>Download Invoice</span>
                  </button>
                  <Link
                    href="/student-profile"
                    className="bg-slate-600 hover:bg-slate-700 text-white px-6 py-3 rounded-xl font-semibold flex items-center justify-center space-x-2 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 cursor-pointer"
                  >
                    <FaHome className="text-lg" />
                    <span>Profile</span>
                  </Link>
                </div>

                {/* Success Message */}
                <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded">
                  <p className="text-emerald-800 font-medium">
                    ✓ Your enrollment request has been successfully processed. 
                    You will receive a confirmation email shortly.
                  </p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Footer info */}
        <div className="text-center mt-6">
          <p className="text-slate-400 text-sm">
            Having issues? Contact support at{" "}
            <a
              href="mailto:support@university.edu"
              className="text-emerald-400 hover:text-emerald-300 font-semibold"
            >
              support@university.edu
            </a>
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
};

const InfoItem = ({ label, value, highlight = false }) => (
  <div>
    <p className="text-xs md:text-sm font-semibold text-slate-600 uppercase tracking-wide mb-1">
      {label}
    </p>
    <p
      className={`text-sm md:text-base font-medium ${
        highlight ? "text-emerald-600 font-bold" : "text-slate-800"
      }`}
    >
      {value}
    </p>
  </div>
);

export default PaymentSuccessPage;