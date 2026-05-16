import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { editSong } from "../../redux/features/songThunks";
import { useParams, useSearchParams } from "react-router-dom";

const EditSong = () => {

    const [audio, setAudio] = useState(null);
    const disPatch = useDispatch();
    const { songs, editing } = useSelector((state) => state.song);

    const { songId } = useParams();
    const song = songs.find((s) => s.id === songId);

    const [formData, setFormData] = useState({
        title: song?.title || "",
        singerName: song?.singerName || "",
        description: song?.description || "",
    });


    // handle text input
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // handle file
    const handleFileChange = (e) => {
        setAudio(e.target.files[0]);
    };

    // submit
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const data = new FormData();
            data.append("title", formData.title);
            data.append("singerName", formData.singerName);
            data.append("description", formData.description);
            
            if (audio) {
                data.append("file", audio);
            }

            try {
                const response = await disPatch(editSong({ id: songId, data }));
                // console.log("reponse ",response);
                toast(response?.payload?.message || "Song edited successfully");
            } catch (err) {
                toast.error(err);
            }

            toast("Song edited successfully 🎵");

        } catch (error) {
            toast.error(error?.message || error || "Failed to upload song");
        }
    };

    return (
        <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow-md">

            <h2 className="flex justify-center items-center text-2xl font-bold mb-6">Edit Song 🎵</h2>

            <form onSubmit={handleSubmit} className="space-y-4">

                {/* Title */}
                <input
                    type="text"
                    name="title"
                    placeholder="Song Title"
                    value={formData.title}
                    onChange={handleChange}
                    className="w-full p-3 border rounded-lg"
                    required
                />

                {/* Singer */}
                <input
                    type="text"
                    name="singerName"
                    placeholder="Singer Name"
                    value={formData.singerName}
                    onChange={handleChange}
                    className="w-full p-3 border rounded-lg"
                    required
                />

                {/* Description */}
                <textarea
                    name="description"
                    placeholder="Description"
                    value={formData.description}
                    onChange={handleChange}
                    className="w-full p-3 border rounded-lg"
                />

                {/* File Upload */}
                <input
                    type="file"
                    accept="audio/*"
                    onChange={handleFileChange}
                    className="w-full"
                />

                {/* Button */}
                <button
                    type="submit"
                    disabled={editing}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
                >
                    {editing ? "Editing..." : "Edit Song"}
                </button>

            </form>
        </div>
    );
};

export default EditSong;