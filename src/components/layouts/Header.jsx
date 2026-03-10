import { Settings } from "lucide-react";
import { ChevronDown } from "lucide-react";
import { Bell } from "lucide-react";
import { Filter, Sun, Plus, Search, Menu } from "lucide-react";

function Header({ sideBarCollapsed, onToggleSidebar }) {
  return (
    <div
      className="bg-white/80 backdrop-blur-xl border-b 
    border-slate-200/50 px-6 py-4"
    >
      <div className="flex items-center justify-between">
        {/* Left Section */}
        <div className="flex items-center space-x-4">
          <button className="p-2 rounded-lg text-slate-600 
            hover:bg-slate-100 transition-colors" onClick={onToggleSidebar}>
            <Menu className="w-5 h-5" />
          </button>
          <div className="hidden md:block">
            <h1 className="text-2xl font-black text-slate-800">Dashboard</h1>
            <p>Welcome back, Alex! Here's what's happening today</p>
          </div>
        </div>

        {/* Center */}
        <div className="flex-3 max-w-md mx-8">
          <div className="relative">
            <Search
              className="w-4 h-4 absolute left-3 top-1/2 
            transform -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              placeholder="Search Anything"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-100 
              border border-slate-200 rounded-xl text-slate-800
              placeholder-slate-500 focus:outline-none focus:ring-2 
              focus:ring-blue-500 focus:border-transparent transition-all
              "
            />
            <button
              className="absolute right-2 top-1/2 
            transform -translate-y-1/2 p-1.5 text-slate-400 
            hover:text-slate-600 "
            >
              <Filter />
            </button>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center space-x-3">
          {/* Quic Action */}
          <button
            className="hidden lg:flex items-center space-x-2 py-2 px-4 
          bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl 
          hover:shadow-lg transition-all"
          >
            <Plus className="w-4 h-4" />
            <span className="text-sm font-medium">New</span>
          </button>
          {/* Toggle */}
          <button
            className="p-2.5 rounded-xl text-slate-600 
          hover:bg-slate-100 transition-colors"
          >
            <Sun />
          </button>

          {/* Notification */}
          <button
            className="relative p-2.5 rounded-xl 
          text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <Bell className="w-5 h-5" />
            <span
              className="absolute -top-1 w-5 h-5 bg-red-500 
            text-white text-xs rounded-full flex items-center 
              justify-center"
            >
              3
            </span>
          </button>

          {/* Settings */}
          <button
            className="p-2.5 rounded-xl text-slate-600 
          hover:bg-slate-100 transition-colors"
          >
            <Settings className="w-5 h-5 " />
          </button>

          {/* User Profile */}
          <div
            className="flex items-center space-x-3 pl-3 border-l 
            border-slate-200"
          >
            <img
              src="src/images/profile.png"
              alt="user"
              className="w-8 h-8 rounded-full ring-2 ring-blue-500"
            />
            <div className="hidden md:block">
              <p className="text-sm font-medium text-slate-500">Alex JohnSon</p>
              <p className="text-xs text-slate-500">Administrator</p>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
