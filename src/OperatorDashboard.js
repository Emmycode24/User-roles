
import React, { useState } from "react";
import { Home, ListChecks, Settings, Bell, LogOut, Menu, X, HardHat } from "lucide-react";

export default function OperatorDashboard() {
  const [isOpen, setIsOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 animate-fade-in">
      {/* Sidebar - Desktop */}
      <aside
        className={`hidden md:flex flex-col bg-gradient-to-b from-blue-700 to-blue-500 text-white shadow-xl transition-all duration-300
        ${isOpen ? "w-64" : "w-20"}`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-4 border-b border-blue-400">
          <span className={`${isOpen ? "block" : "hidden"} text-xl font-extrabold tracking-wide flex items-center gap-2`}>
            <HardHat className="animate-bounce" /> OperatorDesk
          </span>
          <button
            className="text-white hover:bg-blue-600 rounded-full p-1 transition"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Collapse sidebar' : 'Expand sidebar'}
            type="button"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-4">
          <a href="#" className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-600 transition group">
            <Home size={20} className="group-hover:scale-110 transition-transform" /> <span className={`${isOpen ? "block" : "hidden"}`}>Home</span>
          </a>
          <a href="#" className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-600 transition group">
            <ListChecks size={20} className="group-hover:scale-110 transition-transform" /> <span className={`${isOpen ? "block" : "hidden"}`}>Tasks</span>
          </a>
          <a href="#" className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-600 transition group">
            <Settings size={20} className="group-hover:scale-110 transition-transform" /> <span className={`${isOpen ? "block" : "hidden"}`}>Settings</span>
          </a>
          <a href="#" className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-600 transition group">
            <Bell size={20} className="group-hover:scale-110 transition-transform animate-pulse" /> <span className={`${isOpen ? "block" : "hidden"}`}>Notifications</span>
          </a>
        </nav>

        {/* Logout */}
        <button
          className="flex items-center gap-3 p-4 bg-blue-800 hover:bg-red-600 transition rounded-b-xl"
          aria-label="Logout"
          type="button"
        >
          <LogOut size={20} />
          <span className={`${isOpen ? "block" : "hidden"}`}>Logout</span>
        </button>
      </aside>

      {/* Sidebar - Mobile (Overlay) */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex animate-fade-in">
          <div className="w-64 bg-gradient-to-b from-blue-700 to-blue-500 text-white flex flex-col shadow-xl">
            <div className="flex items-center justify-between p-4 border-b border-blue-400">
              <span className="text-xl font-extrabold tracking-wide flex items-center gap-2"><HardHat className="animate-bounce" /> OperatorDesk</span>
              <button
                className="text-white hover:bg-blue-600 rounded-full p-1 transition"
                onClick={() => setMobileOpen(false)}
                aria-label="Close sidebar"
                type="button"
              >
                <X size={22} />
              </button>
            </div>
            <nav className="flex-1 p-4 space-y-4">
              <a href="#" className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-600 transition group">
                <Home size={20} className="group-hover:scale-110 transition-transform" /> Home
              </a>
              <a href="#" className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-600 transition group">
                <ListChecks size={20} className="group-hover:scale-110 transition-transform" /> Tasks
              </a>
              <a href="#" className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-600 transition group">
                <Settings size={20} className="group-hover:scale-110 transition-transform" /> Settings
              </a>
              <a href="#" className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-600 transition group">
                <Bell size={20} className="group-hover:scale-110 transition-transform animate-pulse" /> Notifications
              </a>
            </nav>
            <button
              className="flex items-center gap-3 p-4 bg-blue-800 hover:bg-red-600 transition rounded-b-xl"
              aria-label="Logout"
              type="button"
            >
              <LogOut size={20} /> Logout
            </button>
          </div>
          {/* Overlay background */}
          <div
            className="flex-1 bg-black bg-opacity-50"
            onClick={() => setMobileOpen(false)}
          ></div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-600 shadow-lg rounded-b-3xl px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6 animate-fade-in-down">
          <div className="flex items-center gap-4">
            <img src="https://randomuser.me/api/portraits/men/12.jpg" alt="Profile" className="w-20 h-20 rounded-full border-4 border-white shadow-lg animate-fade-in" />
            <div>
              <h1 className="text-3xl font-extrabold text-white flex items-center gap-2 drop-shadow-lg">
                <HardHat className="text-yellow-300 animate-bounce" /> Welcome, Operator!
              </h1>
              <p className="text-purple-100 mt-1">Your dashboard for managing operations and tasks</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="bg-purple-700 text-white px-4 py-2 rounded-full font-bold shadow animate-pulse">Active Operator</span>
            <button
              className="md:hidden text-white hover:bg-indigo-600 rounded-full p-2 transition border border-white"
              onClick={() => setMobileOpen(true)}
              aria-label="Open sidebar"
              type="button"
            >
              <Menu size={28} />
            </button>
          </div>
        </div>

        {/* Dashboard Content */}
        <section className="p-6 animate-fade-in-up">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Task Progress */}
            <div className="bg-white rounded-2xl shadow-2xl p-8 hover:shadow-pink-200 transition transform hover:-translate-y-2 animate-fade-in-up flex flex-col items-center">
              <h3 className="text-lg font-bold mb-2 text-indigo-700">Tasks Completed</h3>
              <p className="text-3xl font-extrabold text-green-600 mb-4">87%</p>
              <div className="w-full">
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-green-400 to-green-600 animate-pulse" style={{ width: '87%' }}></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">87% of tasks done today</p>
              </div>
            </div>

            {/* Recent Operations */}
            <div className="bg-white rounded-2xl shadow-2xl p-8 hover:shadow-indigo-200 transition transform hover:-translate-y-2 animate-fade-in-up delay-100 flex flex-col items-center">
              <h3 className="text-lg font-bold mb-2 text-indigo-700">Recent Operations</h3>
              <ul className="text-gray-600 space-y-2 w-full">
                <li className="flex items-center gap-2"><span className="text-green-500">✔</span> Task #45 Completed</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✔</span> System Check Passed</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✔</span> Maintenance Scheduled</li>
              </ul>
            </div>

            {/* Notifications */}
            <div className="bg-white rounded-2xl shadow-2xl p-8 hover:shadow-purple-200 transition transform hover:-translate-y-2 animate-fade-in-up delay-200 flex flex-col items-center">
              <h3 className="text-lg font-bold mb-2 text-indigo-700">Notifications <span className="ml-2 bg-pink-500 text-white px-2 py-1 rounded-full text-xs animate-bounce">3 new</span></h3>
              <p className="text-gray-600">📢 3 new tasks assigned!</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
