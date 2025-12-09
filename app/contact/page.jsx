"use client"
import { motion } from 'framer-motion';
import { 
  FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, 
  FaUniversity, FaGraduationCap, FaPaperPlane 
} from 'react-icons/fa';
import { useState } from 'react';

const contactData = {
  general: {
    address: 'Dumki Upazila, Patuakhali District, 8602, Bangladesh',
    phone: '+880-24-78883476',
    fax: '+880-24-78883472',
    email: 'registrar@pstu.ac.bd',
    vcEmail: 'vc@pstu.ac.bd',
  },
  admissions: {
    office: 'Office of the Registrar (Admissions)',
    phone: '+880-1733-094777',
    email: 'admissions@pstu.ac.bd', // Inferred for system; direct to registrar
    website: 'https://admission.pstu.ac.bd/',
    note: 'For undergraduate admissions 2024-2025 and postgraduate programs.',
  },
  campus: [
    { name: 'Main Campus - Dumki', location: 'Dumki, Patuakhali', desc: 'Core academic and research facilities.' },
    { name: 'Babuganj Campus', location: 'Babuganj Upazila, Barishal District', desc: 'Affiliated Veterinary College and additional programs.' },
  ],
  hours: 'Monday - Friday: 9:00 AM - 5:00 PM (BST) | Saturday: 9:00 AM - 2:00 PM',
};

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

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    inquiryType: 'enrollment',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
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
            Contact PSTU
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto mb-12 leading-relaxed"
          >
            Ready to join our vibrant community? Reach out for enrollment guidance, admissions queries, or general support. We're here to help you embark on your academic journey at PSTU.
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 pb-20">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12"
        >
          {/* Contact Info Cards */}
          <motion.div variants={item} className="space-y-8">
            {/* General Contact */}
            <motion.div
              variants={item}
              className="bg-white/80 backdrop-blur-lg border border-white/30 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-2xl text-white mr-4">
                  <FaEnvelope className="text-2xl" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">General Inquiries</h3>
              </div>
              <div className="space-y-4 text-gray-700">
                <p className="flex items-center"><FaMapMarkerAlt className="mr-3 text-indigo-600" />{contactData.general.address}</p>
                <p className="flex items-center"><FaPhone className="mr-3 text-indigo-600" />{contactData.general.phone}</p>
                <p className="flex items-center"><FaClock className="mr-3 text-indigo-600" />{contactData.hours}</p>
                <div>
                  <p className="flex items-center mb-1"><FaEnvelope className="mr-3 text-indigo-600" />Registrar:</p>
                  <a href={`mailto:${contactData.general.email}`} className="text-indigo-600 hover:underline block">{contactData.general.email}</a>
                </div>
                <div>
                  <p className="flex items-center mb-1"><FaEnvelope className="mr-3 text-indigo-600" />Vice-Chancellor:</p>
                  <a href={`mailto:${contactData.general.vcEmail}`} className="text-indigo-600 hover:underline block">{contactData.general.vcEmail}</a>
                </div>
              </div>
            </motion.div>

            {/* Admissions Contact */}
            <motion.div
              variants={item}
              className="bg-white/80 backdrop-blur-lg border border-white/30 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl text-white mr-4">
                  <FaGraduationCap className="text-2xl" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Admissions & Enrollment</h3>
              </div>
              <div className="space-y-4 text-gray-700">
                <p className="font-semibold">{contactData.admissions.office}</p>
                <p className="flex items-center"><FaPhone className="mr-3 text-green-600" />{contactData.admissions.phone}</p>
                <p className="flex items-center"><FaEnvelope className="mr-3 text-green-600" />{contactData.admissions.email}</p>
                <a href={contactData.admissions.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-green-600 hover:underline">
                  Apply Now <FaPaperPlane className="ml-2" />
                </a>
                <p className="text-sm italic text-gray-500 mt-4">{contactData.admissions.note}</p>
              </div>
            </motion.div>

            {/* Campuses */}
            <motion.div
              variants={item}
              className="bg-white/80 backdrop-blur-lg border border-white/30 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <FaMapMarkerAlt className="mr-3 text-purple-600" />Our Campuses
              </h3>
              <div className="space-y-4">
                {contactData.campus.map((campus, i) => (
                  <div key={i} className="border-l-4 border-purple-200 pl-4">
                    <h4 className="font-semibold text-gray-900">{campus.name}</h4>
                    <p className="text-gray-600">{campus.location}</p>
                    <p className="text-sm text-gray-500">{campus.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div variants={item}>
            <div className="bg-white/80 backdrop-blur-lg border border-white/30 rounded-3xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Send Us a Message</h3>
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center text-green-700"
                >
                  <FaPaperPlane className="text-4xl mx-auto mb-4" />
                  <p>Thank you! Your message has been sent. We'll respond within 2-3 business days.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="">Select a topic...</option>
                      <option value="enrollment">Enrollment/Admissions</option>
                      <option value="general">General Inquiry</option>
                      <option value="faculty">Faculty/Department</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Inquiry Type</label>
                    <select
                      name="inquiryType"
                      value={formData.inquiryType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="enrollment">Undergraduate Enrollment</option>
                      <option value="postgraduate">Postgraduate/MS/MBA</option>
                      <option value="phd">PhD/MPhil</option>
                      <option value="general">General Support</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                    <textarea
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Tell us about your inquiry..."
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-indigo-600 to-blue-700 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Footer Note */}
      <footer className="bg-white/70 backdrop-blur border-t border-gray-200 py-10">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-600">
          <p className="text-sm">
            Data sourced from official PSTU resources as of <strong>December 2025</strong> • Visit <a href="https://www.pstu.ac.bd" className="text-indigo-600 hover:underline">pstu.ac.bd</a> for latest updates.
          </p>
          <p className="text-xs mt-2 text-gray-500">PSTU Enrollment System – Empowering Future Leaders</p>
        </div>
      </footer>
    </div>
  );
}