import React from "react";
import { useSelector } from "react-redux";

const MySongs = () => {

  const { songs, loading } = useSelector((state) => state?.song);

  return (
    <div className="p-4 min-h-screen">

      <h2 className="text-2xl font-bold mb-6">My Songs 🎵</h2>

      {songs?.length === 0 ? (
        <p>No songs uploaded yet</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 ">

          {songs.map((song) => (
            <div
              key={song.id}
              className="bg-gray-400 shadow-md rounded-xl p-4 flex flex-col gap-3"
            >

              {/* Title */}
              <h3 className="text-lg font-semibold">{song.title}</h3>

              {/* Singer */}
              <p className="text-gray-600">{song.singerName}</p>

              {/* Audio Player */}
              <audio controls src={song.audioUrl} className="w-full" />

              {/* Description */}
              <p className="text-sm text-gray-500">
                {song.description}
              </p>
            </div>
          ))}

        </div>
      )}
    </div>
  );
};

export default MySongs;