// src/components/layout/TopNavbar.jsx
import { FaBars, FaBell, FaEllipsisH, FaSearch } from 'react-icons/fa';

export default function TopNavbar() {
  return (
    <div className="w-full bg-white shadow-sm px-6 py-3 flex items-center justify-between font-sans">
      {/* Left Section: Hamburger + Logo + Nav */}
      <div className="flex items-center space-x-6">
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 cursor-pointer">
          <FaBars />
        </div>

        <span className="text-xl font-semibold text-gray-800">Constructor</span>

        <div className="flex items-center space-x-6 text-gray-600 text-sm">
          <span className="cursor-pointer hover:text-blue-500">Dashboard</span>
          <span className="cursor-pointer hover:text-blue-500">Analytics</span>
          <span className="cursor-pointer hover:text-blue-500">News</span>
          <span className="cursor-pointer hover:text-blue-500">User Privacy</span>
          <span className="cursor-pointer hover:text-blue-500">Contacts</span>
          <FaEllipsisH className="text-gray-400" />
        </div>
      </div>

      {/* Right Section: Search + Actions */}
      <div className="flex items-center space-x-6">
        <div className="flex items-center bg-gray-100 rounded-full px-3 py-1 text-sm text-gray-500 w-72">
          <FaSearch className="mr-2" />
          <input
            type="text"
            placeholder="Search Products, Keyword or Clients"
            className="bg-transparent outline-none w-full"
          />
        </div>

        <div className="relative">
          <FaBell className="text-gray-500 text-lg" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-pink-500 rounded-full border-2 border-white" />
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-700">Clayton Santos</span>
          <img
            src="/avatars/clayton.jpg"
            alt="Clayton Santos"
            className="w-8 h-8 rounded-full object-cover border border-gray-300"
          />
        </div>
      </div>
    </div>
  );
}
