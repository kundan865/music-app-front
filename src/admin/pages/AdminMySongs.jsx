import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { editSong, getAllSongs } from "../../redux/features/songThunks";
import { useNavigate } from "react-router-dom";

const AdminMySongs = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { songs, loading } = useSelector((state) => state.song);

  useEffect(() => {
    dispatch(getAllSongs());
  }, [dispatch]);

  const handleDelete = (id) => {
    if (confirm("Delete this song?")) {
      dispatch(deleteSong(id));
    }
  };

  const handleUpdate = (id) => {
    navigate(`/dashboard/edit-song/${id}`);
  };

  if (loading) return <p className="text-center">Loading songs...</p>;

  return (
    <div className="p-4">

      <h2 className="text-2xl font-bold mb-6">My Songs 🎵</h2>

      {songs?.length === 0 ? (
        <p>No songs uploaded yet</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">

          {songs.map((song) => (
            <div
              key={song.id}
              className="bg-white shadow-md rounded-xl p-4 flex flex-col gap-3"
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

              {/* Actions */}
              <div className="flex justify-between mt-2">

                <button
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  onClick={() => handleDelete(song.id)}
                >
                  Delete
                </button>

                <button
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  onClick={() => handleUpdate(song.id)}
                >
                  Edit
                </button>

              </div>

            </div>
          ))}

        </div>
      )}
    </div>
  );
};

export default AdminMySongs;