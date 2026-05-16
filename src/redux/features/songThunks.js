import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../connect/api";

export const uploadSong = createAsyncThunk(
    "songs/upload",
    async (songData, { rejectWithValue }) => {
        try {
            const response = await api.post("/songs/upload", songData, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("accesToken")}`
                }
            });

            return response?.data;
        } catch (error) {
            const message =
                error?.response?.data?.message ||
                error?.response?.data?.error ||
                error?.message ||
                "Something went wrong";

            return rejectWithValue(
                typeof message === "string" ? message : JSON.stringify(message)
            );
        }
    }
);

export const getAllSongs = createAsyncThunk(
    "get/songs",
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get("/songs");
            return response?.data;
        } catch (error) {
            const message =
                error?.response?.data?.message ||
                error?.response?.data?.error ||
                error?.message ||
                "Something went wrong";

            return rejectWithValue(
                typeof message === "string" ? message : JSON.stringify(message)
            );
        }
    }
);

export const deleteSong = createAsyncThunk(
    "songs/delete",
    async (songId, { rejectWithValue }) => {
        try {
            const response = await api.delete(`/songs/${songId}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("accessToken")}`
                }
            });
            return response?.data;
        } catch (error) {
            const message =
                error?.response?.data?.message ||
                error?.response?.data?.error ||
                error?.message ||
                "Something went wrong";

            return rejectWithValue(
                typeof message === "string" ? message : JSON.stringify(message)
            );
        }
    }
);

export const editSong = createAsyncThunk(
    "songs/edit",
    async ({ id, data }, { rejectWithValue }) => {
        try {
            console.log("song id ",id);
            console.log("song data ",data)
            const response = await api.put(`/songs/${id}`, data, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
                    "Content-Type": "multipart/form-data"
                }
            });
            return response?.data;
        } catch (error) {
            const message =
                error?.response?.data?.message ||
                error?.response?.data?.error ||
                error?.message ||
                "Something went wrong";

            return rejectWithValue(
                typeof message === "string" ? message : JSON.stringify(message)
            );
        }
    }
);
