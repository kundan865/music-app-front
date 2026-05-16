import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { setUser } from "../redux/features/userSlice";
import { logout } from "../redux/features/userThunks";
import { FaFontAwesomeLogoFull } from "react-icons/fa";
import { getAllSongs } from "../redux/features/songThunks";
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const [isProfile, setIsProfile] = useState(false);
  const dispatch = useDispatch();

  const { songs } = useSelector((state)=> state.song.songs);

  useEffect(()=>{
    dispatch(getAllSongs());
  },[dispatch])

  const { user, isLoggedIn } = useSelector((state) => state.user);

  const isAdmin = user?.roles?.some(role => role === "ROLE_ADMIN");


  const handleProfile = () => {
    isProfile ? setIsProfile(false) : setIsProfile(true);
    if (isProfile) {
      navigate(`/profile/${user.id}`)
    } else {
      navigate("/")
    }
  }

  const handleLogout = async () => {

    try {
      const response = await dispatch(logout()).unwrap();
      dispatch(setUser(null));
      localStorage.clear();
      navigate("/");
      toast.success(response);
    } catch (error) {
      toast.error(error || error?.error || error?.message || "something went wrong");
    }
  }


  return (
    <nav className="bg-gray-900 text-white px-4 md:px-6 py-4">
      <div className="flex justify-between items-center">

        <h1 className="text-lg md:text-xl font-bold cursor-pointer"
          onClick={() => navigate('/')}>
          🎵 MyMusic
        </h1>




        {/* Desktop */}
        <div className="hidden md:flex space-x-6 items-center">

          {
            isAdmin && <button onClick={() => navigate("/dashboard")}>Dashboard</button>
          }

          <div className="cursor-pointer" onClick={() => handleProfile()}>
            <img
              src="https://ui-avatars.com/api/?name=User"
              alt="Avatar"
              className="w-8 h-8 rounded-full"
            />
          </div>

          <button onClick={() => navigate('/')}>Home</button>
          <button onClick={() => navigate('/my-songs')}>My Songs</button>
          {isLoggedIn ? (
            <button onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <button onClick={() => navigate('/login')}>
              Login
            </button>
          )}

        </div>

        {/* Mobile */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
        
      </div>

      {isOpen && (
        <div className="md:hidden mt-4 flex flex-col space-y-4">
          {
            isAdmin && <button onClick={()=>navigate("/dashboard")}>Dashboard</button>
          }
          <button onClick={() => { navigate('/'); setIsOpen(false); }}>Home</button>
          <button onClick={() => { navigate('/my-songs'); setIsOpen(false); }}>My Songs</button>
          {isLoggedIn ? (
            <button onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <button onClick={() => navigate('/login')}>
              Login
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;