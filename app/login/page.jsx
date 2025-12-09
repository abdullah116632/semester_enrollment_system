'use client';

import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginStudent } from '@/redux/slices/authSlice';
import { useRouter } from 'next/navigation';

export default function StudentLogin() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { loading, error } = useSelector((state) => state.auth);

  const [form, setForm] = useState({
    universityId: '',
    password: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(loginStudent(form));
    console.log(result)
    if (result.meta.requestStatus === 'fulfilled') {
      router.push('/student-profile'); 
    }
  };

  return (
    // Background: Vibrant Gradient (Deep Indigo to Cyan)
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-900 to-cyan-700 p-4">
      
      {/* Login Card: Brighter and more defined */}
      <div className="bg-white rounded-2xl shadow-2xl shadow-indigo-900/50 p-10 w-full max-w-sm transform transition-all duration-500 hover:shadow-cyan-700/50">
        
        {/* Header */}
        <h1 className="text-4xl font-extrabold text-center mb-2 text-indigo-800 tracking-tight">
          Welcome Back
        </h1>
        <p className="text-center text-gray-500 mb-8">
          Sign in to your PSTU Student Account
        </p>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-300 text-red-700 p-3 rounded-lg mb-4 text-sm font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* University ID Input */}
          <div>
            <label htmlFor="universityId" className="block text-gray-700 font-semibold mb-2 text-sm">
              Student ID
            </label>
            <input
              id="universityId"
              type="text"
              name="universityId"
              value={form.universityId}
              onChange={handleChange}
              placeholder="sudent id"
              // Input Style: Soft shadow and focus ring
              className="w-full px-5 py-3 border border-gray-300 rounded-xl bg-gray-50 focus:outline-none focus:ring-4 focus:ring-cyan-200 focus:border-cyan-500 transition-all duration-200 text-gray-800 shadow-inner"
              required
            />
          </div>

          {/* Password Input */}
          <div>
            <label htmlFor="password" className="block text-gray-700 font-semibold mb-2 text-sm">
              Password
            </label>
            <input
              id="password"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full px-5 py-3 border border-gray-300 rounded-xl bg-gray-50 focus:outline-none focus:ring-4 focus:ring-cyan-200 focus:border-cyan-500 transition-all duration-200 text-gray-800 shadow-inner"
              required
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            // Button Style: Bold Gradient CTA
            className="w-full bg-linear-to-r from-cyan-600 to-indigo-600 hover:from-cyan-700 hover:to-indigo-700 text-white py-3 rounded-xl font-bold text-lg shadow-lg shadow-cyan-500/50 hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:shadow-none cursor-pointer"
            disabled={loading}
          >
            {loading ? 'Authenticating...' : 'Login'}
          </button>
        </form>

        {/* Footer Link */}
        <div className="text-center mt-8">
          <p className="text-gray-600 text-sm">
            New to PSTU?{' '}
            <a 
              href="/student-register" 
              className="text-indigo-600 font-bold hover:text-cyan-600 hover:underline transition-colors"
            >
              Register now
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}