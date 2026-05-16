import { NavLink } from "react-router-dom";

const DashboardSidebar = ({ setIsOpen }) => {
    return (
        <div className="w-64 bg-gray-500 text-white p-4">

            <h2 className="text-xl font-bold mb-6">🎵 Dashboard</h2>

            <nav className="flex flex-col gap-3">

                <NavLink onClick={() => setIsOpen(false)} to="/dashboard" end className="hover:text-gray-300">
                    Home
                </NavLink>

                <NavLink onClick={() => setIsOpen(false)} to="/dashboard/my-songs" className="hover:text-gray-300">
                    My Songs
                </NavLink>

                <NavLink onClick={() => setIsOpen(false)} to="/dashboard/upload" className="hover:text-gray-300">
                    Upload Song
                </NavLink>

            </nav>
        </div>
    );
};

export default DashboardSidebar;