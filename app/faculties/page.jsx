"use client"
import { motion } from 'framer-motion';
import { 
  FaUniversity, FaSearch, FaGraduationCap, FaUsers, 
  FaBookOpen, FaArrowRight, FaBuilding, FaLeaf, 
  FaLaptopCode, FaBriefcase, FaFish, FaHeartbeat,
  FaGlobeAmericas, FaGavel, FaFlask 
} from 'react-icons/fa';
import { useState } from 'react';


const facultiesData = [
  { name: 'Faculty of Agriculture', icon: FaLeaf, color: 'from-green-400 to-emerald-600', bg: 'bg-green-50/80', border: 'border-green-200', hover: 'hover:shadow-green-300/50', depts: 12, focus: 'Sustainable crop production, soil health, rural development', departments: ['Agronomy', 'Soil Science', 'Entomology', 'Horticulture', 'Plant Pathology', 'Genetics & Plant Breeding', 'Agroforestry', 'Agricultural Botany', 'Biochemistry', 'Agricultural Extension'], faculty: ['Prof. Swadesh Chandra Samanta (Former VC)', 'Dr. Md. Abdul Alim', 'Prof. Khondoker Jahengir Alam'] },
  { name: 'Faculty of Computer Science & Engineering', icon: FaLaptopCode, color: 'from-blue-500 to-cyan-600', bg: 'bg-blue-50/80', border: 'border-blue-200', hover: 'hover:shadow-blue-300/50', depts: 5, focus: 'AI, Software, Electronics & Communication', departments: ['CSIT', 'Software Engineering', 'CCE', 'EEE'], faculty: ['Dr. S.M. Taohidul Islam', 'Md. Naimur Rahman', 'Muhammad Masud Rana'] },
  { name: 'Faculty of Business Administration', icon: FaBriefcase, color: 'from-purple-500 to-indigo-600', bg: 'bg-purple-50/80', border: 'border-purple-200', hover: 'hover:shadow-purple-300/50', depts: 6, focus: 'Economics, Finance, Marketing & Management', departments: ['Economics & Sociology', 'Marketing', 'Management Studies', 'Finance & Banking', 'Accounting', 'English'], faculty: ['20+ PhD faculty in Economics & Marketing'] },
  { name: 'Faculty of Animal Science & Veterinary Medicine', icon: FaHeartbeat, color: 'from-amber-500 to-orange-600', bg: 'bg-amber-50/80', border: 'border-amber-200', hover: 'hover:shadow-amber-300/50', depts: 11, focus: 'Livestock, Veterinary Care & Public Health', departments: ['Medicine & Surgery', 'Poultry Science', 'Dairy Science', 'Pathology', 'Microbiology'], faculty: ['Dr. Md. Abdur Rashid (Chairman)', 'Dr. Faisal Kabir', 'Dr. Noni Gopal Saha'] },
  { name: 'Faculty of Fisheries', icon: FaFish, color: 'from-cyan-500 to-teal-600', bg: 'bg-cyan-50/80', border: 'border-cyan-200', hover: 'hover:shadow-cyan-300/50', depts: 5, focus: 'Aquaculture & Marine Resource Management', departments: ['Aquaculture', 'Fisheries Biology', 'Marine Fisheries', 'Fisheries Technology'], faculty: ['15–20 researchers in fish physiology & conservation'] },
  { name: 'Faculty of Nutrition & Food Science', icon: FaFlask, color: 'from-red-500 to-pink-600', bg: 'bg-red-50/80', border: 'border-red-200', hover: 'hover:shadow-red-300/50', depts: 7, focus: 'Human Nutrition & Food Safety', departments: ['Food Microbiology', 'Food Technology', 'Nutrition & Dietetics', 'Post-Harvest Tech'], faculty: ['Md. Shajadul Islam', 'Md. A. Tareq'] },
  { name: 'Faculty of Environmental Science & Disaster Management', icon: FaGlobeAmericas, color: 'from-emerald-500 to-green-600', bg: 'bg-emerald-50/80', border: 'border-emerald-200', hover: 'hover:shadow-emerald-300/50', depts: 5, focus: 'Climate Resilience & Disaster Risk Reduction', departments: ['Environmental Science', 'Disaster Resilience', 'Geo-Information Science', 'Emergency Management'], faculty: ['Prof. Dr. A K M Abdul Ahad Biswas', 'Md. Shahin', 'Dr. Md. Tariqul Islam Shajib'] },
  { name: 'Faculty of Law & Land Administration', icon: FaGavel, color: 'from-indigo-600 to-blue-700', bg: 'bg-indigo-50/80', border: 'border-indigo-200', hover: 'hover:shadow-indigo-300/50', depts: 5, focus: 'Land Policy, Law & Geomatics', departments: ['Law & Land Admin', 'Land Policy', 'Geomatics', 'Land Records'], faculty: ['Md. Abdur Rahim'] },
  { name: 'Faculty of Emerging Sciences', icon: FaFlask, color: 'from-violet-500 to-purple-700', bg: 'bg-violet-50/80', border: 'border-violet-200', hover: 'hover:shadow-violet-300/50', depts: 'Interdisciplinary', focus: 'Biotech, Data Science & Innovation', departments: ['Cross-departmental programs'], faculty: ['10–15 members across disciplines'] },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
};

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } }
};

export default function FacultiesPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredFaculties = facultiesData.filter(f =>
    f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.focus.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center justify-center w-28 h-28 mb-8 bg-gradient-to-br from-blue-600 to-purple-700 rounded-3xl shadow-2xl"
            >
              <FaUniversity className="text-white text-5xl" />
            </motion.div>

            <motion.h1
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-800"
            >
              PSTU Faculties
            </motion.h1>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto mb-12 leading-relaxed"
            >
              Discover <span className="font-bold text-indigo-600">9 world-class faculties</span> driving innovation in coastal science, technology, and sustainable development.
            </motion.p>

            {/* Stats */}
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16"
            >
              {[
                { icon: FaUniversity, value: "9", label: "Faculties", color: "from-blue-500 to-blue-700" },
                { icon: FaBookOpen, value: "59", label: "Departments", color: "from-green-500 to-emerald-600" },
                { icon: FaUsers, value: "254+", label: "Faculty Members", color: "from-purple-500 to-pink-600" },
              ].map((stat, i) => (
                <motion.div key={i} variants={item} className="group">
                  <div className="bg-white/80 backdrop-blur-lg border border-white/30 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                      <stat.icon className="text-white text-3xl" />
                    </div>
                    <div className="text-5xl font-black text-gray-900">{stat.value}</div>
                    <div className="text-gray-600 font-medium text-lg mt-2">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Search Bar */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="max-w-2xl mx-auto"
            >
              <div className="relative">
                <FaSearch className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
                <input
                  type="text"
                  placeholder="Search faculties or research areas..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-16 pr-6 py-5 rounded-2xl border border-gray-200 bg-white/90 backdrop-blur shadow-lg focus:outline-none focus:ring-4 focus:ring-indigo-300 text-lg transition-all"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Faculties Grid */}
        <section className="max-w-7xl mx-auto px-6 pb-20">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
          >
            {filteredFaculties.map((faculty, index) => {
              const Icon = faculty.icon;
              return (
                <motion.div
                  key={index}
                  variants={item}
                  whileHover={{ y: -12, transition: { duration: 0.3 } }}
                  className={`group relative overflow-hidden rounded-3xl border ${faculty.border} ${faculty.bg} backdrop-blur-sm shadow-xl hover:shadow-2xl ${faculty.hover} transition-all duration-500`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity" />
                  
                  <div className={`h-2 bg-gradient-to-r ${faculty.color}`} />
                  
                  <div className="p-8">
                    <div className="flex items-start justify-between mb-6">
                      <div className={`p-4 rounded-2xl bg-white/60 shadow-lg backdrop-blur`}>
                        <Icon className={`text-3xl bg-gradient-to-br ${faculty.color} bg-clip-text text-transparent`} />
                      </div>
                      <span className="px-4 py-2 bg-white/70 rounded-full text-sm font-bold text-gray-700 shadow">
                        {faculty.depts} Depts
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r transition-all duration-300" style={{ backgroundImage: `linear-gradient(to right, #1e293b, #334155)` }}>
                      {faculty.name}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">{faculty.focus}</p>

                    <div className="space-y-5">
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
                          <FaBookOpen className="mr-2 text-indigo-600" /> Departments
                        </h4>
                        <div className="grid grid-cols-1 gap-2">
                          {faculty.departments.slice(0, 4).map((dept, i) => (
                            <div key={i} className="flex items-center text-sm text-gray-700">
                              <FaArrowRight className="mr-3 text-indigo-400 text-xs" />
                              {dept}
                            </div>
                          ))}
                          {faculty.departments.length > 4 && (
                            <p className="text-xs text-gray-500 italic ml-5">+ {faculty.departments.length - 4} more</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
                          <FaUsers className="mr-2 text-indigo-600" /> Notable Faculty
                        </h4>
                        <ul className="space-y-2">
                          {faculty.faculty.slice(0, 3).map((member, i) => (
                            <li key={i} className="text-sm text-gray-700 flex items-start">
                              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                              {member}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="px-8 pb-6">
                    <a href="#" className="text-indigo-600 font-medium text-sm hover:text-indigo-800 flex items-center group">
                      Explore Faculty <FaArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </section>

        {/* Footer Note */}
        <footer className="bg-white/70 backdrop-blur border-t border-gray-200 py-10">
          <div className="max-w-7xl mx-auto px-6 text-center text-gray-600">
            <p className="text-sm">
              Data accurate as of <strong>December 2025</strong> • Source: <a href="https://pstu.ac.bd" className="text-indigo-600 hover:underline">pstu.ac.bd</a>
            </p>
            <p className="text-xs mt-2 text-gray-500">Designed with ❤️ for the PSTU community</p>
          </div>
        </footer>
      </div>
    </>
  );
}