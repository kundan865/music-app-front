import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { uploadSong } from "../../redux/features/songThunks";
import { useSearchParams } from "react-router-dom";

const UploadSong = () => {
  const [formData, setFormData] = useState({
    title: "",
    singerName: "",
    description: "",
  });



  const [audio, setAudio] = useState(null);
  const [loading, setLoading] = useState(false);
  const disPatch = useDispatch();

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

    if (!audio) {
      toast("Please upload audio file");
      return;
    }

    try {
      setLoading(true);

      const data = new FormData();
      data.append("title", formData.title);
      data.append("singerName", formData.singerName);
      data.append("description", formData.description);
      data.append("file", audio);

      try {
        const response = await disPatch(uploadSong(data));
        toast(response?.payload?.message || "Song uploaded successfully");
      } catch (err) {
        toast.error(err);
      }

      toast("Song uploaded successfully 🎵");

      // reset
      setFormData({
        title: "",
        singerName: "",
        description: "",
      });
      setAudio(null);

    } catch (error) {
      toast.error(error?.message || error || "Failed to upload song");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow-md">

      <h2 className="text-2xl font-bold mb-6">Upload Song 🎵</h2>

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
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
        >
          {loading ? "Uploading..." : "Upload Song"}
        </button>

      </form>
    </div>
  );
};

export default UploadSong;