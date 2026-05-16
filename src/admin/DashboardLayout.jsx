import { Outlet } from "react-router-dom";
import DashboardSidebar from "./DashboardSidebar";
import DashboardTopbar from "./DashboardTopbar";
import { useState } from "react";

const DashboardLayout = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">

      {/* 🔹 Sidebar */}
      <div
        className={`
    fixed top-0 left-0 h-screen w-64 bg-white shadow-xl z-50
    transform transition-transform duration-300 ease-in-out
    ${isOpen ? "translate-x-0" : "-translate-x-full"}

    md:static md:translate-x-0 md:h-full
  `}
      >
        <DashboardSidebar setIsOpen={setIsOpen} />
      </div>

      {/* 🔹 Main */}
      <div className="flex-1 flex flex-col h-full">

        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between p-4 bg-white shadow-md">
          <h1 className="font-semibold text-lg">Dashboard</h1>
          <button
            onClick={() => setIsOpen(true)}
            className="text-2xl"
          >
            ☰
          </button>
        </div>

        {/* Desktop Topbar */}
        <DashboardTopbar />

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;