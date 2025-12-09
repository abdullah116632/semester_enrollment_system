"use client";

import {
  FaTimesCircle,
  FaHeadset,
  FaRedoAlt,
  FaHome,
  FaExclamationTriangle,
} from "react-icons/fa";
import Link from "next/link";

const PaymentFailPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-red-900 to-slate-900 flex flex-col justify-center items-center p-4 md:p-6 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-red-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-96 h-96 bg-rose-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-4000"></div>

      <div className="w-full max-w-2xl relative z-0">
        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100">
          {/* Header with gradient */}
          <div className="bg-gradient-to-r from-red-600 via-orange-600 to-rose-600 p-8 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -mr-16 -mt-16"></div>
            <div className="relative z-10">
              <div className="inline-block mb-4 text-6xl">
                <FaTimesCircle className="text-white drop-shadow-lg animate-pulse" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                Payment Failed!
              </h1>
              <p className="text-red-100 text-lg">
                We couldn't process your payment
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 md:p-8 space-y-6">
            {/* Error Details */}
            <div className="bg-gradient-to-br from-red-50 to-orange-50 border-l-4 border-red-600 p-6 rounded-lg">
              <div className="flex items-start space-x-4">
                <FaExclamationTriangle className="text-red-600 text-2xl flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-red-800 mb-2 text-lg">
                    What went wrong?
                  </h3>
                  <p className="text-red-700 mb-2">
                    Your payment could not be processed due to one of the
                    following reasons:
                  </p>
                  <ul className="space-y-2 text-red-700 text-sm">
                    <li className="flex items-center space-x-2">
                      <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                      <span>Insufficient funds in your account</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                      <span>Invalid card or payment details</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                      <span>Payment gateway temporary issue</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                      <span>Transaction limit exceeded</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Recommended Actions */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 p-6 rounded-lg">
              <h3 className="font-semibold text-blue-800 mb-4 flex items-center space-x-2">
                <span className="inline-block w-2 h-2 bg-blue-600 rounded-full"></span>
                <span>What you can do:</span>
              </h3>
              <ol className="space-y-3 text-blue-700 text-sm">
                <li className="flex items-start space-x-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                    1
                  </span>
                  <span>Verify your payment details and try again</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                    2
                  </span>
                  <span>Check your bank account for sufficient balance</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                    3
                  </span>
                  <span>Try a different payment method if available</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                    4
                  </span>
                  <span>Contact our support team for assistance</span>
                </li>
              </ol>
            </div>

            {/* Support Section */}
            <div className="bg-gradient-to-br from-slate-100 to-slate-50 p-6 rounded-lg border border-slate-200">
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-red-100 p-3 rounded-lg">
                  <FaHeadset className="text-red-600 text-xl" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800">
                  Need Help?
                </h3>
              </div>
              <p className="text-slate-700 mb-3">
                Our support team is ready to help you resolve this issue.
              </p>
              <a
                href="mailto:support@pstu.ac.bd"
                className="inline-flex items-center space-x-2 text-red-600 hover:text-red-700 font-semibold transition-colors"
              >
                <span>📧 support@pstu.ac.bd</span>
              </a>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-200">
              <button
                onClick={() => (window.location.href = "/student-enroll")}
                className="bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white px-6 py-3 rounded-xl font-semibold flex items-center justify-center space-x-2 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 cursor-pointer"
              >
                <FaRedoAlt className="text-lg" />
                <span>Retry Payment</span>
              </button>
              <Link
                href="/dashboard"
                className="bg-slate-600 hover:bg-slate-700 text-white px-6 py-3 rounded-xl font-semibold flex items-center justify-center space-x-2 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 cursor-pointer"
              >
                <FaHome className="text-lg" />
                <span>Go to Profile</span>
              </Link>
            </div>

            {/* Info Message */}
            <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded text-sm text-amber-800">
              <p className="font-medium mb-1">💡 Note:</p>
              <p>
                Your payment attempt has been recorded. You may try again
                without any additional charges.
              </p>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="text-center mt-6">
          <p className="text-slate-400 text-sm">
            If you continue to experience issues, please visit{" "}
            <a
              href="/faq"
              className="text-red-400 hover:text-red-300 font-semibold"
            >
              our FAQ page
            </a>{" "}
            or contact us.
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

export default PaymentFailPage;
