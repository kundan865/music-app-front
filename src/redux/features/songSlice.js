import { createSlice } from "@reduxjs/toolkit";
import { login, logout, updateProfile } from "./userThunks";
import { deleteSong, editSong, getAllSongs, uploadSong } from "./songThunks";


const songSlice = createSlice({
    name: "Songs",
    initialState: {
        songs: [],
        loading: false,
        editing: false
    },
    reducers: {
        setSongs: (state, action) => {
            state.songs = action.payload;
        }
    },
    extraReducers: (builder) => {

        // upload song
        builder.addCase(uploadSong.pending, (state, action) => {
            state.loading = true;
        })
        builder.addCase(uploadSong.fulfilled, (state, action) => {
            state.songs = [...state.songs, action.payload];
        })
        builder.addCase(uploadSong.rejected, (state, action) => {
            state.loading = false;
        })

        // get  all songs
        builder.addCase(getAllSongs.pending, (state, action) => {
            state.loading = true;
        })
        builder.addCase(getAllSongs.fulfilled, (state, action) => {
            state.songs = action.payload;
            state.loading = false;
        })
        builder.addCase(getAllSongs.rejected, (state, action) => {
            state.loading = false;
        })

        // delete song
        builder.addCase(deleteSong.pending, (state, action) => {
            // state.loading = true;
        })
        builder.addCase(deleteSong.fulfilled, (state, action) => {
            state.songs = state.songs.filter((song) => song.id !== action.payload.id);
            // state.loading = false;
        })
        builder.addCase(deleteSong.rejected, (state, action) => {
            // state.loading = false;
        })

        // song edit
        builder.addCase(editSong.pending, (state, action) => {
            state.editing = true;
        })
        builder.addCase(editSong.fulfilled, (state, action) => {
            state.editing = false;
            state.songs = state.songs.map((song) => (song.id === action.payload.id ? action.payload : song));
        })
        builder.addCase(editSong.rejected, (state, action) => {
            state.editing = false;
        })
    }
})
export const { setSongs } = songSlice.actions;

export default songSlice.reducer;