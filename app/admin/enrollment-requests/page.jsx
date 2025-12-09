"use client";

import { clearAdminMessages, fetchAllAdminRequests, updateAdminCheck } from "@/redux/slices/EnrollmentRequestSlice";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { CheckCircle2, AlertCircle, Clock, TrendingUp, Hourglass, CheckSquare } from "lucide-react";

export default function AdminRequestsPage() {
  const dispatch = useDispatch();

  const { requests, loading, error, success } = useSelector(
    (state) => state.enrollmentRequest
  );

  useEffect(() => {
    dispatch(fetchAllAdminRequests());
  }, [dispatch]);

  useEffect(() => {
    if (success) {
      setTimeout(() => dispatch(clearAdminMessages()), 2000);
    }
  }, [success, dispatch]);

  const handleAdminCheck = (id) => {
    dispatch(updateAdminCheck(id)).then(() => {
      dispatch(fetchAllAdminRequests());
    });
  };

  const pendingRequests = requests?.filter(r => !r.isAdminChecked) || [];
  const approvedRequests = requests?.filter(r => r.isAdminChecked) || [];

  const stats = {
    total: requests?.length || 0,
    approved: approvedRequests.length,
    pending: pendingRequests.length,
  };

  const RequestTable = ({ data, isPending, title, icon: Icon }) => (
    <div className="rounded-xl overflow-hidden border border-white/10 backdrop-blur bg-white/5 shadow-2xl">
      <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border-b border-white/10 p-6 flex items-center gap-3">
        <Icon className="w-6 h-6 text-white" />
        <h2 className="text-2xl font-bold text-white">{title}</h2>
        <span className="ml-auto px-3 py-1 bg-white/10 rounded-full text-sm font-semibold text-white">
          {data.length}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-white/5 border-b border-white/10">
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-200">Student Name</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-200">University ID</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-200">Transaction ID</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-200">Amount</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-200">Status</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-200">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-white/5">
            {data.length === 0 ? (
              <tr>
                <td colSpan="6" className="px-6 py-12 text-center">
                  <AlertCircle className="w-12 h-12 text-gray-500 mx-auto mb-3 opacity-50" />
                  <p className="text-gray-400">
                    {isPending ? "No pending requests" : "No approved requests"}
                  </p>
                </td>
              </tr>
            ) : (
              data.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-white/5 transition-colors group"
                >
                  <td className="px-6 py-4">
                    <p className="text-white font-medium group-hover:text-blue-300 transition-colors">
                      {item.student?.fullName}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-300 font-mono text-sm">
                      {item.student?.universityId}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-300 font-mono text-sm">
                      {item.transactionId}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-white font-semibold">
                      ${item.totalAmount?.toLocaleString()}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {isPending ? (
                        <>
                          <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                          <span className="text-orange-400 text-sm font-semibold">Pending</span>
                        </>
                      ) : (
                        <>
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-green-400 text-sm font-semibold">Approved</span>
                        </>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {isPending ? (
                      <button
                        onClick={() => handleAdminCheck(item.id)}
                        className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 cursor-pointer whitespace-nowrap"
                      >
                        Verify & Approve
                      </button>
                    ) : (
                      <button
                        disabled
                        className="px-4 py-2 bg-gray-700/50 text-gray-400 font-semibold rounded-lg cursor-not-allowed border border-gray-600/50 whitespace-nowrap"
                      >
                        Approved
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 lg:p-8">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white">
            Enrollment Requests
          </h1>
        </div>
        <p className="text-gray-400 mt-2">Manage and verify student enrollment requests</p>
      </div>

      {/* Alert Messages */}
      {loading && (
        <div className="mb-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl flex items-center gap-3 backdrop-blur">
          <Clock className="w-5 h-5 text-blue-400 animate-spin" />
          <span className="text-blue-300 font-medium">Loading requests...</span>
        </div>
      )}
      {error && (
        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center gap-3 backdrop-blur">
          <AlertCircle className="w-5 h-5 text-red-400" />
          <span className="text-red-300 font-medium">{error}</span>
        </div>
      )}
      {success && (
        <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-xl flex items-center gap-3 backdrop-blur animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-green-400" />
          <span className="text-green-300 font-medium">{success}</span>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all">
          <p className="text-gray-400 text-sm font-medium mb-2">Total Requests</p>
          <p className="text-3xl font-bold text-white">{stats.total}</p>
        </div>
        <div className="bg-orange-500/10 backdrop-blur border border-orange-500/30 rounded-xl p-6 hover:bg-orange-500/20 transition-all">
          <p className="text-orange-300 text-sm font-medium mb-2">Pending Review</p>
          <p className="text-3xl font-bold text-orange-300">{stats.pending}</p>
        </div>
        <div className="bg-green-500/10 backdrop-blur border border-green-500/30 rounded-xl p-6 hover:bg-green-500/20 transition-all">
          <p className="text-green-300 text-sm font-medium mb-2">Approved</p>
          <p className="text-3xl font-bold text-green-300">{stats.approved}</p>
        </div>
      </div>

      {/* Pending Requests Section */}
      <div className="mb-12">
        <RequestTable
          data={pendingRequests}
          isPending={true}
          title="Pending Requests"
          icon={Hourglass}
        />
      </div>

      {/* Approved Requests Section */}
      <div>
        <RequestTable
          data={approvedRequests}
          isPending={false}
          title="Approved Requests"
          icon={CheckSquare}
        />
      </div>
    </div>
  );
}