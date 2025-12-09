'use client';

import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white mt-1">
      <div className="max-w-6xl mx-auto py-12 px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* About Section */}
        <div>
          <h2 className="text-xl font-bold mb-4">About PSTU</h2>
          <p className="text-gray-300 text-sm">
            Patuakhali Science and Technology University is committed to excellence in education, research, and innovation. Join us to shape the future.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-bold mb-4">Quick Links</h2>
          <ul className="text-gray-300 space-y-2 text-sm">
            <li><a href="/" className="hover:text-blue-400">Home</a></li>
            <li><a href="/enroll" className="hover:text-blue-400">Enroll</a></li>
            <li><a href="/profile" className="hover:text-blue-400">Profile</a></li>
            <li><a href="/login" className="hover:text-blue-400">Login</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h2 className="text-xl font-bold mb-4">Contact</h2>
          <ul className="text-gray-300 space-y-2 text-sm">
            <li>📍 Patuakhali, Bangladesh</li>
            <li>📧 info@pstu.edu.bd</li>
            <li>📞 +880 1234 567890</li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h2 className="text-xl font-bold mb-4">Follow Us</h2>
          <div className="flex space-x-4 mt-2">
            <a href="#" className="hover:text-blue-400"><FaFacebookF /></a>
            <a href="#" className="hover:text-blue-400"><FaTwitter /></a>
            <a href="#" className="hover:text-blue-400"><FaInstagram /></a>
            <a href="#" className="hover:text-blue-400"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-blue-800 text-gray-300 text-sm text-center py-4">
        &copy; {new Date().getFullYear()} Patuakhali Science and Technology University. All rights reserved.
      </div>
    </footer>
  );
}
