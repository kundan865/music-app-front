import { useNavigate } from "react-router-dom";

const DashboardTopbar = () => {

    

  return (
    <div className="bg-white shadow px-4 py-3 flex justify-center items-center">

      <input
        placeholder="Search songs..."
        className="border px-3 py-1 rounded w-1/2"
      />
    </div>
  );
};

export default DashboardTopbar;