import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../connect/api";

export const sendOtp = createAsyncThunk(
    "send/otp",
    async (email, { rejectWithValue }) => {
        try {
            const response = await api.post(`/user/send-otp/${email}`);

            return response?.data;
        } catch (error) {
            const message =
                error?.response?.data?.message ||
                error?.response?.data?.error ||
                error?.message ||
                "Payment verification failed";

            return rejectWithValue(
                typeof message === "string" ? message : JSON.stringify(message)
            );
        }
    }
);


export const changePassword = createAsyncThunk(
    "change/password",
    async (data, { rejectWithValue }) => {
        try {

            const response = await api.post("/user/reset-password", data);
            return response?.data;

        } catch (error) {
            const message =
                error?.response?.data?.message ||
                error?.response?.data?.error ||
                error?.message ||
                "Payment verification failed";

            return rejectWithValue(
                typeof message === "string" ? message : JSON.stringify(message)
            );
        }
    }
);

export const verifyOtp = createAsyncThunk(
    "verify/otp",
    async (data, { rejectWithValue }) => {
        try {

            const response = await api.post("/user/verify", data);
            return response?.data;

        } catch (error) {
            const message =
                error?.response?.data?.message ||
                error?.response?.data?.error ||
                error?.message ||
                "Payment verification failed";

            return rejectWithValue(
                typeof message === "string" ? message : JSON.stringify(message)
            );
        }
    }
);


export const login = createAsyncThunk(
    "user/login",
    async (data, { rejectWithValue }) => {
        try {
            const response = await api.post("/user/login", data);

            return response?.data;
        } catch (error) {
            const message =
                error?.response?.data?.message ||
                error?.response?.data?.error ||
                error?.message ||
                "Payment verification failed";

            return rejectWithValue(
                typeof message === "string" ? message : JSON.stringify(message)
            );
        }
    }
);

export const signup = createAsyncThunk(
    "user/suignup",
    async (data, { rejectWithValue }) => {
        try {
            const response = await api.post("/user/signup", data);

            return response?.data;
        } catch (error) {
            const message =
                error?.response?.data?.message ||
                error?.response?.data?.error ||
                error?.message ||
                "Payment verification failed";

            return rejectWithValue(
                typeof message === "string" ? message : JSON.stringify(message)
            );
        }
    }
);


export const logout = createAsyncThunk(
    "user/logout",
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.post("/user/logout", {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
                },
            });
            return response?.data;
        } catch (error) {
            const message =
                error?.response?.data?.message ||
                error?.response?.data?.error ||
                error?.message ||
                "Payment verification failed";

            return rejectWithValue(
                typeof message === "string" ? message : JSON.stringify(message)
            );
        }
    }
);

export const updateProfile = createAsyncThunk(
    "user/updateProfile",
    async ({ userId, data }, { rejectWithValue }) => {
        try {
            const res = await api.put(`/user/update/profile/${userId}`, data, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
                },
            });
            return res?.data;
        } catch (error) {
            const message =
                error?.response?.data?.message ||
                error?.response?.data?.error ||
                error?.message ||
                "Payment verification failed";

            return rejectWithValue(
                typeof message === "string" ? message : JSON.stringify(message)
            );
        }
    }
);















