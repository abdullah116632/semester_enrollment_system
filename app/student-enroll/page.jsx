"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Calendar, FileCheck, CreditCard, AlertCircle, ArrowRight } from "lucide-react";

export default function EnrollPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-blue-700 via-purple-600 to-indigo-700 bg-clip-text text-transparent">
            Course Enrollment Portal
          </h1>
          <p className="mt-4 text-xl text-gray-700 font-medium">
            Secure your academic journey — Enroll with confidence!
          </p>
        </div>

        {/* 4 EQUAL-SIZED BOXES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {/* Box 1: Enrollment Eligibility */}
          <motion.div
            whileHover={{ y: -8 }}
            className="h-full bg-white/90 backdrop-blur-lg rounded-3xl p-10 shadow-2xl border border-blue-100 flex flex-col"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-blue-100 rounded-2xl">
                <AlertCircle className="w-9 h-9 text-blue-700" />
              </div>
              <h3 className="text-2xl font-bold text-blue-900">Eligibility Rules</h3>
            </div>
            <div className="flex-1 space-y-3 text-gray-700">
              <p className="font-semibold text-blue-800">You must meet these requirements:</p>
              <ul className="space-y-2">
                {["All previous dues cleared", "Passed prerequisite courses", "Active student status"].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="text-green-600 text-xl">Check</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-4 text-amber-900 text-sm">
              <strong>Warning:</strong> Incomplete requirements will block enrollment.
            </div>
          </motion.div>

          {/* Box 2: Payment Methods */}
          <motion.div
            whileHover={{ y: -8 }}
            className="h-full bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-10 shadow-2xl text-white flex flex-col"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-white/20 backdrop-blur rounded-2xl">
                <CreditCard className="w-9 h-9" />
              </div>
              <h3 className="text-2xl font-bold">Payment Options</h3>
            </div>
            <div className="flex-1 space-y-4">
              <p className="text-lg">Complete payment via:</p>
              <div className="space-y-3">
                {["UddoktaPay (Online)", "bKash / Nagad / Rocket", "Bank Transfer", "Finance Office (Cash)"].map((method, i) => (
                  <div key={i} className="bg-white/15 backdrop-blur rounded-xl px-5 py-3 text-center">
                    {method}
                    {i === 0 && <span className="ml-3 text-xs bg-yellow-400 text-black px-2 py-1 rounded-full">Recommended</span>}
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-6 text-sm opacity-90">
              <AlertCircle className="inline w-5 h-5 mr-1" />
              Payment required <strong>before</strong> enrollment starts
            </p>
          </motion.div>

          {/* Box 3: New Semester Enrollment */}
          <motion.div
            whileHover={{ y: -8 }}
            className="h-full bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-10 shadow-2xl text-white flex flex-col cursor-pointer"
            onClick={() => router.push("/student-enroll/current")}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="p-4 bg-white/20 backdrop-blur rounded-2xl">
                <Calendar className="w-10 h-10" />
              </div>
              <ArrowRight className="w-10 h-10 opacity-70 group-hover:translate-x-3 transition-all" />
            </div>
            <h3 className="text-3xl font-bold mb-4">New Semester Enrollment</h3>
            <p className="flex-1 text-lg opacity-95">
              Register for your regular courses for the upcoming semester. Choose your schedule and lock your classes now!
            </p>
            <button className="mt-8 w-full py-5 bg-white text-blue-700 font-bold text-xl rounded-2xl hover:bg-blue-50 transition-all shadow-lg cursor-pointer">
              Start Enrollment
            </button>
          </motion.div>

          {/* Box 4: Retake / Improvement */}
          <motion.div
            whileHover={{ y: -8 }}
            className="h-full bg-gradient-to-br from-emerald-600 to-teal-700 rounded-3xl p-10 shadow-2xl text-white flex flex-col cursor-pointer"
            onClick={() => router.push("/student-enroll/retake-course")}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="p-4 bg-white/20 backdrop-blur rounded-2xl">
                <FileCheck className="w-10 h-10" />
              </div>
              <ArrowRight className="w-10 h-10 opacity-70 group-hover:translate-x-3 transition-all" />
            </div>
            <h3 className="text-3xl font-bold mb-4">Retake & Improvement</h3>
            <p className="flex-1 text-lg opacity-95">
              Re-enroll in courses to improve your grades. Limited seats — enroll early for best chance!
            </p>
            <button className="mt-8 w-full py-5 bg-white text-emerald-700 font-bold text-xl rounded-2xl hover:bg-emerald-50 transition-all shadow-lg cursor-pointer">
              Enroll for Retake
            </button>
          </motion.div>
        </div>

        {/* Support Footer */}
        <div className="mt-16 text-center bg-white/70 backdrop-blur-lg rounded-3xl py-8 px-10 shadow-xl max-w-4xl mx-auto">
          <p className="text-lg text-gray-700">
            <strong>Need assistance?</strong> Email: 
            <a href="mailto:academic@pstu.ac.bd" className="text-blue-700 font-bold ml-1">academic@pstu.ac.bd</a>
            {" "}• Phone: <span className="font-bold">+880-4422-123456</span>
          </p>
        </div>
      </div>
    </div>
  );
}