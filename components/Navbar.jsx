"use client";

import Link from "next/link";
import { useSelector } from "react-redux";

export default function Navbar() {
  const { token, student } = useSelector((state) => state.auth);

  return (
    <nav className="bg-white shadow-md px-8 py-3 flex justify-between items-center z-10 sticky top-0">
      {/* Logo/Brand */}
      <Link href="/">
        <span className="text-2xl font-extrabold text-blue-800 tracking-wide cursor-pointer hover:text-blue-600 transition-colors duration-200">
          PSTU
        </span>
      </Link>

      {/* Menu/Navigation Links */}
      <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-sm lg:text-base">
        {/* Your original links - unchanged */}
        <Link href="/">
          <span className="text-gray-700 cursor-pointer font-medium hover:text-blue-600 px-3 py-2 rounded-lg transition-colors duration-200">
            Home
          </span>
        </Link>

        <Link href="/student-enroll">
          <span className="text-gray-700 cursor-pointer font-medium hover:text-blue-600 px-3 py-2 rounded-lg transition-colors duration-200">
            Enroll
          </span>
        </Link>

        {/* New university standard links - added here */}
        <Link href="/about">
          <span className="text-gray-700 cursor-pointer font-medium hover:text-blue-600 px-3 py-2 rounded-lg transition-colors duration-200">
            About
          </span>
        </Link>

        <Link href="/faculties">
          <span className="text-gray-700 cursor-pointer font-medium hover:text-blue-600 px-3 py-2 rounded-lg transition-colors duration-200">
            Faculties
          </span>
        </Link>

        <Link href="/contact">
          <span className="text-gray-700 cursor-pointer font-medium hover:text-blue-600 px-3 py-2 rounded-lg transition-colors duration-200">
            Contact
          </span>
        </Link>

        {/* Your original highlighted button - unchanged */}
        {token ? (
          <Link href="/student-profile">
            <img
              src={student?.imageUrl || "/default-avatar.png"} // fallback image
              alt="Student Avatar"
              className="w-10 h-10 rounded-full border-2 border-blue-500 cursor-pointer hover:scale-105 transition-transform duration-200"
            />
          </Link>
        ) : (
          <Link href="/login">
            <span className="text-white cursor-pointer font-semibold bg-red-600 hover:bg-red-700 px-4 py-2 rounded-full shadow-md transition-colors duration-200">
              Login
            </span>
          </Link>
        )}
      </div>
    </nav>
  );
}
