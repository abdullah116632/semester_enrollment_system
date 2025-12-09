"use client";

import { fetchStudentProfile, logout } from "@/redux/slices/authSlice";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { LogOut, User, Mail, Phone, Award, Calendar, Building2, Home, CheckCircle2, Loader, MapPin, Shield } from "lucide-react";
import AdmitCardSection from "@/components/AdmitCardSection";
import InfoCard from "@/components/InFocard";



export default function StudentProfilePage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { student, loading, error } = useSelector((state) => state.auth);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    dispatch(fetchStudentProfile());
  }, [dispatch]);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    dispatch(logout());
    router.push("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-12 h-12 text-indigo-500 animate-spin mx-auto mb-4" />
          <p className="text-white text-xl font-semibold">Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (error || !student) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-6">
        <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-8 max-w-md text-center backdrop-blur">
          <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-4">
            <LogOut className="w-8 h-8 text-red-400" />
          </div>
          <p className="text-red-300 text-lg font-semibold">
            {error || "No student data found!"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Profile Card */}
        <div className="relative mb-12">
          {/* Background glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 blur-3xl rounded-3xl" />
          
          <div className="relative bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
            {/* Top gradient bar */}
            <div className="h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
            
            {/* Header with Gradient Background */}
            <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-10 text-white relative overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -mr-48 -mt-48" />
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -ml-48 -mb-48" />
              
              <div className="relative flex items-center justify-between flex-col lg:flex-row gap-8">
                {/* Profile Info */}
                <div className="flex items-center gap-8 flex-1">
                  {/* Avatar */}
                  <div className="relative flex-shrink-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-full blur-xl" />
                    <img
                      src={student.imageUrl || "/default-avatar.png"}
                      alt="Profile"
                      className="relative w-40 h-40 rounded-full border-4 border-white shadow-2xl object-cover ring-4 ring-white/20"
                    />
                    <div className="absolute bottom-0 right-0 w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full border-4 border-white flex items-center justify-center shadow-lg">
                      <CheckCircle2 className="w-7 h-7 text-white" />
                    </div>
                  </div>

                  {/* User Details */}
                  <div className="flex-1">
                    <h1 className="text-5xl font-extrabold drop-shadow-lg mb-4">
                      {student.fullName}
                    </h1>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-lg opacity-95 hover:opacity-100 transition-opacity">
                        <Mail className="w-5 h-5 flex-shrink-0" />
                        <span className="break-all">{student.email}</span>
                      </div>
                      {student.phoneNumber && (
                        <div className="flex items-center gap-3 text-lg opacity-95 hover:opacity-100 transition-opacity">
                          <Phone className="w-5 h-5 flex-shrink-0" />
                          <span>{student.phoneNumber}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-3 text-lg opacity-95 hover:opacity-100 transition-opacity">
                        <Shield className="w-5 h-5 flex-shrink-0" />
                        <span>Active Student</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="flex items-center justify-center gap-3 bg-white/20 hover:bg-white/30 disabled:bg-white/10 disabled:opacity-50 px-8 py-4 rounded-2xl font-bold text-white border border-white/40 transition-all duration-300 hover:scale-105 disabled:cursor-not-allowed whitespace-nowrap backdrop-blur-md"
                >
                  {isLoggingOut ? (
                    <>
                      <Loader className="w-6 h-6 animate-spin" />
                      Logging out...
                    </>
                  ) : (
                    <>
                      <LogOut className="w-6 h-6" />
                      Logout
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Profile Details Grid */}
            <div className="p-10 lg:p-14">
              <div className="mb-10">
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-2 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  Academic Information
                </h2>
                <div className="h-1 w-20 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mt-2" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <InfoCard
                  icon={<Award className="w-6 h-6" />}
                  label="University ID"
                  value={student.universityId}
                  gradient="from-blue-500 to-cyan-500"
                />
                <InfoCard
                  icon={<Award className="w-6 h-6" />}
                  label="Registration No."
                  value={student.registrationNumber}
                  gradient="from-purple-500 to-pink-500"
                />
                <InfoCard
                  icon={<Calendar className="w-6 h-6" />}
                  label="Current Semester"
                  value={student.semester}
                  gradient="from-emerald-500 to-teal-500"
                />
                <InfoCard
                  icon={<Calendar className="w-6 h-6" />}
                  label="Session"
                  value={student.session}
                  gradient="from-orange-500 to-red-500"
                />
                <InfoCard
                  icon={<Building2 className="w-6 h-6" />}
                  label="Faculty"
                  value={student.faculty}
                  gradient="from-indigo-500 to-purple-600"
                />
                <InfoCard
                  icon={<Home className="w-6 h-6" />}
                  label="Residential Hall"
                  value={student.hall || "Not Assigned"}
                  gradient="from-rose-500 to-pink-600"
                />
              </div>

              {/* Status Badge */}
              <div className="mt-12 flex justify-center">
                <div className={`inline-flex items-center gap-3 px-10 py-5 rounded-full text-white font-bold text-lg shadow-2xl transition-all duration-300 ${
                  student.isActive
                    ? "bg-gradient-to-r from-green-500 via-emerald-500 to-teal-600"
                    : "bg-gradient-to-r from-gray-500 to-gray-700"
                }`}>
                  <CheckCircle2 className="w-8 h-8" />
                  {student.isActive ? "Active Student" : "Inactive"}
                </div>
              </div>
            </div>

            {/* Bottom gradient bar */}
            <div className="h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500" />
          </div>
        </div>

        {/* Admit Card Section */}
        <AdmitCardSection student={student} />

        {/* Footer */}
        <div className="text-center mt-16 pb-8">
          <p className="text-gray-400 text-sm font-medium">
            <span className="text-gray-300">Patuakhali Science and Technology University</span> • Academic Year 2024–2025
          </p>
        </div>
      </div>
    </div>
  );
}