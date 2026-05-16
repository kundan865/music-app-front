import { createSlice } from "@reduxjs/toolkit";
import { login, logout, updateProfile } from "./userThunks";


const userSlice = createSlice({
    name: "User",
    initialState: {
        user: null,
        isLoggedIn: false,
        logging: false,
        logouting: false,
        updating: false
    },
    reducers: {
        setUser: (state, action) => {
            state.user = action.payload;
        }
    },
    extraReducers: (builder) => {

        // login
        builder.addCase(login.pending, (state, action) => {
            state.logging = true;
        })
        builder.addCase(login.fulfilled, (state, action) => {
            state.logging = false;
            state.isLoggedIn = true;
        })
        builder.addCase(login.rejected, (state, action) => {
            state.logging = false;
        })

        // logout 
        builder.addCase(logout.pending, (state, action) => {
            state.logouting = true;
        })
        builder.addCase(logout.fulfilled, (state, action) => {
            state.logouting = false;
            state.isLoggedIn = false;
        })
        builder.addCase(logout.rejected, (state, action) => {
            state.logouting = false;
        })

        // update profile
        builder
            .addCase(updateProfile.pending, (state, action) => {
                state.updating = true;
            })
            .addCase(updateProfile.rejected, (state, action) => {
                state.updating = false;
            })
            .addCase(updateProfile.fulfilled, (state, action) => {
                state.user = action.payload;
                state.updating = false;
            })
    }
})
export const { setUser } = userSlice.actions;

export default userSlice.reducer;