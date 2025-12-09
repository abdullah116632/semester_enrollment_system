'use client';

import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { loginAdmin } from '@/redux/slices/adminAuthSlice';

export default function AdminLogin() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { loading, error, token } = useSelector((state) => state.adminAuth);

  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  console.log(token)

  // Redirect if already logged in
  useEffect(() => {
    if (token) {
      router.replace('/admin'); // redirect to admin panel
    }
  }, [token, router]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(loginAdmin(form));
    console.log(result.meta.requestStatus)
    if (result.meta.requestStatus === 'fulfilled') {
      router.push('/admin'); // redirect after login
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-900 to-cyan-700 p-4">
      <div className="bg-white rounded-2xl shadow-2xl shadow-indigo-900/50 p-10 w-full max-w-sm transform transition-all duration-500 hover:shadow-cyan-700/50">
        
        <h1 className="text-4xl font-extrabold text-center mb-2 text-indigo-800 tracking-tight">
          Admin Login
        </h1>
        <p className="text-center text-gray-500 mb-8">
          Sign in with your admin account
        </p>

        {error && (
          <div className="bg-red-50 border border-red-300 text-red-700 p-3 rounded-lg mb-4 text-sm font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-gray-700 font-semibold mb-2 text-sm">
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="admin@example.com"
              className="w-full px-5 py-3 border border-gray-300 rounded-xl bg-gray-50 focus:outline-none focus:ring-4 focus:ring-cyan-200 focus:border-cyan-500 transition-all duration-200 text-gray-800 shadow-inner"
              required
            />
          </div>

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

          <button
            type="submit"
            className="w-full bg-linear-to-r from-cyan-600 to-indigo-600 hover:from-cyan-700 hover:to-indigo-700 text-white py-3 rounded-xl font-bold text-lg shadow-lg shadow-cyan-500/50 hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:shadow-none cursor-pointer"
            disabled={loading}
          >
            {loading ? 'Authenticating...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
}
