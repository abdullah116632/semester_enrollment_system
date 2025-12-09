"use client";

import { motion } from "framer-motion";
import { GraduationCap, Users, Building2, Newspaper, Sparkles, Target, Globe, ArrowRight, Calendar, TrendingUp } from "lucide-react";

export default function HomePage() {
  const stats = [
    { label: "Faculties", value: 9, icon: Building2, gradient: "from-purple-500 to-violet-600" },
    { label: "Departments", value: 59, icon: GraduationCap, gradient: "from-blue-500 to-cyan-600" },
    { label: "Students", value: 3538, icon: Users, gradient: "from-emerald-500 to-teal-600" },
    { label: "Faculty Members", value: 254, icon: Sparkles, gradient: "from-orange-500 to-pink-600" },
  ];

  const faculties = [
    "Faculty of Agriculture",
    "Faculty of Computer Science and Engineering",
    "Faculty of Business Administration",
    "Faculty of Animal Science and Veterinary Medicine",
    "Faculty of Fisheries",
    "Faculty of Nutrition and Food Science",
    "Faculty of Environmental Science and Disaster Management",
    "Faculty of Law and Land Administration",
    "Faculty of Post Graduate Studies",
  ];

  const newsItems = [
    { title: "Upcoming Seminar on Climate Change", date: "December 5, 2025", excerpt: "Join us for an insightful seminar on the impacts of climate change in coastal regions." },
    { title: "New Research Publication", date: "November 20, 2025", excerpt: "Our faculty members have published a groundbreaking paper on sustainable agriculture." },
    { title: "Admission Notice for 2026", date: "November 15, 2025", excerpt: "Applications for undergraduate programs are now open. Apply today!" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white overflow-x-hidden">
      {/* Floating Particles Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
            animate={{
              x: [0, 100, 0],
              y: [0, -100, 0],
            }}
            transition={{
              duration: 20 + i * 5,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              top: `${20 + i * 15}%`,
              left: `${10 + i * 15}%`,
            }}
          />
        ))}
      </div>

      {/* Hero Section - Cinematic & Bold */}
      <section className="relative py-40 px-6">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mb-8"
          >
            <span className="inline-block px-6 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm font-medium tracking-wider">
              WELCOME TO THE FUTURE OF EDUCATION
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, type: "spring", stiffness: 80 }}
            className="text-6xl md:text-8xl font-black tracking-tight"
          >
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
              PSTU
            </span>
            <br />
            <span className="text-5xl md:text-7xl text-white/90">Patuakhali Science &</span>
            <br />
            <span className="text-5xl md:text-7xl bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Technology University
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mt-10 text-xl md:text-2xl text-blue-100/80 max-w-4xl mx-auto leading-relaxed font-light"
          >
            Pioneering Excellence in Science, Technology & Innovation since 2001
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="mt-12 flex flex-col sm:flex-row gap-6 justify-center"
          >
            <a href="#admission" className="group inline-flex items-center gap-3 px-8 py-5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full font-bold text-lg shadow-2xl hover:shadow-cyan-500/50 transition-all hover:scale-105">
              Explore Admission <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </a>
            <a href="#about" className="px-8 py-5 border-2 border-white/30 rounded-full font-bold text-lg backdrop-blur-md hover:bg-white/10 transition-all">
              Learn More
            </a>
          </motion.div>
        </div>
      </section>

      {/* Stats Section - Floating Glass Cards */}
      <section className="relative -mt-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.8, type: "spring", stiffness: 100 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 rounded-3xl blur-xl group-hover:blur-2xl transition-all" />
              <div className="relative bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-8 hover:bg-white/20 transition-all duration-500 hover:border-white/40">
                <div className="flex flex-col items-center">
                  <div className={`p-4 rounded-2xl bg-gradient-to-br ${stat.gradient} shadow-2xl mb-4 group-hover:scale-110 transition-transform`}>
                    <stat.icon className="w-10 h-10 text-white" />
                  </div>
                  <motion.div
                    className="text-5xl font-black"
                    initial={{ scale: 0.5 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: i * 0.2 + 0.5, type: "spring", stiffness: 200 }}
                  >
                    {stat.value.toLocaleString()}
                  </motion.div>
                  <p className="mt-3 text-lg font-medium text-blue-200">{stat.label}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="mt-40 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              About PSTU
            </h2>
            <p className="mt-8 text-xl text-blue-100 leading-relaxed">
              Established in 2001, Patuakhali Science and Technology University stands as a beacon of modern education in southern Bangladesh. With a strong focus on applied sciences, sustainability, and innovation, we nurture leaders who shape a better future.
            </p>
            <div className="mt-10 flex items-center gap-8">
              <div>
                <div className="text-4xl font-bold text-cyan-400">20+</div>
                <div className="text-blue-300">Years of Excellence</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-purple-400">50+</div>
                <div className="text-blue-300">Research Labs</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-pink-400">95%</div>
                <div className="text-blue-300">Employability Rate</div>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-cyan-500/20 to-purple-600/20 rounded-3xl p-8 backdrop-blur-xl border border-white/10">
              <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-96" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Faculties - Horizontal Scroll on Mobile */}
      <section id="faculties" className="mt-40 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-5xl md:text-6xl font-black text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
          >
            Our Faculties
          </motion.h2>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            {faculties.map((faculty, i) => (
              <motion.div
                key={faculty}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group relative bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/10 hover:border-white/30 transition-all hover:-translate-y-4"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-purple-600/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <h3 className="relative text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {faculty}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* News Section */}
      <section id="news" className="mt-40 px-6 py-20 bg-black/30">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-5xl md:text-6xl font-black text-center bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent"
          >
            Latest News & Events
          </motion.h2>
          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {newsItems.map((news, i) => (
              <motion.article
                key={news.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                className="group relative bg-white/5 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/10 hover:border-cyan-500/50 transition-all"
              >
                <div className="p-8">
                  <div className="flex items-center gap-3 text-cyan-400 mb-4">
                    <Calendar className="w-5 h-5" />
                    <span className="text-sm">{news.date}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {news.title}
                  </h3>
                  <p className="mt-4 text-blue-200 leading-relaxed">
                    {news.excerpt}
                  </p>
                  <div className="mt-6 text-cyan-400 font-medium flex items-center gap-2 group-hover:gap-4 transition-all">
                    Read more <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
                <div className="h-1 bg-gradient-to-r from-cyan-500 to-teal-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision - Split Hero */}
      <section className="mt-40 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-2xl">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-gradient-to-br from-cyan-600 to-blue-700 p-16"
          >
            <Target className="w-16 h-16 text-cyan-200 mb-6" />
            <h3 className="text-4xl font-black mb-6">Our Mission</h3>
            <p className="text-xl text-cyan-100 leading-relaxed">
              To create and disseminate knowledge through cutting-edge research and quality education that addresses societal needs and drives sustainable national development.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-gradient-to-bl from-purple-600 to-indigo-700 p-16"
          >
            <Globe className="w-16 h-16 text-purple-200 mb-6" />
            <h3 className="text-4xl font-black mb-6">Our Vision</h3>
            <p className="text-xl text-purple-100 leading-relaxed">
              To become a globally recognized center of excellence in science, technology, and innovation — producing ethical leaders for a better tomorrow.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 text-center bg-gradient-to-t from-black/50 to-transparent">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="max-w-5xl mx-auto"
        >
          <h2 className="text-6xl md:text-8xl font-black bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
            Join the Future
          </h2>
          <p className="mt-8 text-2xl md:text-3xl text-blue-200 font-light">
            Be Part of Bangladesh's Leading Science & Technology University
          </p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="mt-12 px-12 py-6 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full text-xl font-bold shadow-2xl hover:shadow-cyan-500/50 transition-all"
          >
            Apply Now for 2026
          </motion.button>
        </motion.div>
      </section>
    </div>
  );
}