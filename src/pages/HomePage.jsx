import React from "react";
import { useSelector } from "react-redux";

const HomePage = () => {

  const { songs } = useSelector((state) => state?.song);

  return (
    <div className="px-4 sm:px-6 md:px-10 py-6 md:py-10">

      {/* Heading */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6">
        Welcome to MyMusic 🎶
      </h2>

      {/* Songs Section */}
      <div className="mt-8 md:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">

        {
           songs?.length===0 ? (
            <p className="text-gray-500">No songs available.</p>
           ) : (
            songs?.map((song) => (
              <div key={song.id} className="p-4 border rounded-xl shadow hover:shadow-lg transition">
                <h3 className="font-semibold text-base sm:text-lg">{song.title}</h3>
                <audio src={song?.audioUrl} controls></audio>
                <p className="text-sm text-gray-500">{song?.singerName}</p>
              </div>
            ))
          )
        }

      </div>
    </div>
  );
};

export default HomePage;