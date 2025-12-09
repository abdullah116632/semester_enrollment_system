'use client';

import { useRouter } from 'next/navigation';
import { Building2, Users, BookOpen, CheckCircle, ArrowRight } from 'lucide-react';

const AdminDashboard = () => {
  const router = useRouter();

  const dashboardOptions = [
    { 
      name: 'Hall', 
      path: '/admin/hall',
      icon: Building2,
      color: 'from-blue-500 to-cyan-500',
      desc: 'Manage halls and accommodations'
    },
    { 
      name: 'Faculty', 
      path: '/admin/faculty',
      icon: BookOpen,
      color: 'from-purple-500 to-pink-500',
      desc: 'Oversee faculty members'
    },
    { 
      name: 'Students', 
      path: '/admin/students',
      icon: Users,
      color: 'from-orange-500 to-red-500',
      desc: 'Student records and profiles'
    },
    { 
      name: 'Enrollment Requests', 
      path: '/admin/enrollment-requests',
      icon: CheckCircle,
      color: 'from-green-500 to-emerald-500',
      desc: 'Review and approve enrollments'
    },
  ];

  const handleNavigation = (path) => {
    router.push(path);
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-20">
        {/* Header */}
        <div className="mb-20">
          <div className="inline-block mb-6">
            <div className="px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full border border-blue-500/30 backdrop-blur">
              <p className="text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                Welcome Back, Admin
              </p>
            </div>
          </div>
          <h1 className="text-6xl lg:text-7xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-purple-200">
            Dashboard Control
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl">
            Manage your institution's core operations—halls, faculty, students, and enrollment requests—all in one powerful interface.
          </p>
        </div>

        {/* Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {dashboardOptions.map((option, index) => {
            const Icon = option.icon;
            return (
              <div
                key={index}
                onClick={() => handleNavigation(option.path)}
                className="group relative cursor-pointer"
              >
                {/* Card background with border */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/[0.02] rounded-2xl border border-white/10 group-hover:border-white/20 transition-all duration-500"></div>
                
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${option.color} opacity-0 group-hover:opacity-[0.08] rounded-2xl transition-opacity duration-500`}></div>

                {/* Content */}
                <div className="relative p-8 h-full flex flex-col">
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${option.color} p-3 mb-6 group-hover:scale-110 transition-transform duration-500`}>
                    <Icon className="w-full h-full text-white" />
                  </div>

                  {/* Title and description */}
                  <div className="mb-auto">
                    <h3 className="text-2xl font-bold mb-2 group-hover:text-white transition-colors">
                      {option.name}
                    </h3>
                    <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                      {option.desc}
                    </p>
                  </div>

                  {/* Arrow indicator */}
                  <div className="flex items-center gap-2 mt-6">
                    <span className="text-sm font-semibold text-white/60 group-hover:text-white/100 transition-colors">
                      Access
                    </span>
                    <ArrowRight className="w-4 h-4 text-white/60 group-hover:text-white/100 group-hover:translate-x-1 transition-all duration-300" />
                  </div>
                </div>

                {/* Shine effect on hover */}
                <div className="absolute inset-0 rounded-2xl overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-white/10">
          <div>
            <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">24/7</p>
            <p className="text-sm text-gray-400 mt-2">Uptime</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">4</p>
            <p className="text-sm text-gray-400 mt-2">Management Modules</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400">100%</p>
            <p className="text-sm text-gray-400 mt-2">Data Security</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400">Live</p>
            <p className="text-sm text-gray-400 mt-2">Real-time Updates</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;