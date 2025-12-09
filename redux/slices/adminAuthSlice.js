import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/utils/axios";

// -----------------------------
// 1️⃣ Login API: get JWT token
// -----------------------------
export const loginAdmin = createAsyncThunk(
  "auth/loginAdmin",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await api.post("/AdminAuth/login", { email, password });
      const { token } = response.data;
      console.log(token)
      localStorage.setItem("token", token);
      return { token };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Login failed");
    }
  }
);

// -----------------------------
// 2️⃣ Get profile API using token
// -----------------------------
export const getAdminProfile = createAsyncThunk(
  "admin/fetchProfile",
  async (_, { rejectWithValue }) => {
    try {
      console.log("request come");
      const res = await api.get(`/AdminAuth/profile`);
      localStorage.setItem("student", JSON.stringify(res.data));
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to load admin profile"
      );
    }
  }
);


const initialState = {
  token: null,
  user: null,
  loading: false,
  error: null,
};

const adminAuthSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.token = null;
      state.student = null;
      localStorage.removeItem("token");
      localStorage.removeItem("student");
    },
    setAuth: (state, action) => {
      // Used by initializeAuth() to restore token + student
      state.token = action.payload.token;
      state.student = action.payload.student;
    },
  },
  extraReducers: (builder) => {
    // Login
    builder
      .addCase(loginAdmin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginAdmin.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
      })
      .addCase(loginAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Fetch Profile
    builder.addCase(getAdminProfile.pending, (state) => {
      state.loading = true;
      state.error = null;
    });

    // Fulfilled
    builder.addCase(getAdminProfile.fulfilled, (state, action) => {
      state.loading = false;
      state.admin = action.payload;
    });

    // Rejected
    builder.addCase(getAdminProfile.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
  },
});

export const { logoutAdmin, setAuth } = adminAuthSlice.actions;
export default adminAuthSlice.reducer;
