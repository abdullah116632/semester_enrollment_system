import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/utils/axios";

// -----------------------------
// 1️⃣ Login API: get JWT token
// -----------------------------
export const loginStudent = createAsyncThunk(
  "auth/loginStudent",
  async ({ universityId, password }, { rejectWithValue }) => {
    try {
      const response = await api.post("/Auth/login", {
        universityId,
        password,
      });
      const { token } = response.data;
      localStorage.setItem("token", token);
      return { token };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Login failed");
    }
  }
);

export const registerStudent = createAsyncThunk(
  "auth/registerStudent",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await api.post("/Auth/register", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log(response)

      return response.data; // { message: "Registration successful." }
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Registration failed"
      );
    }
  }
);

// -----------------------------
// 2️⃣ Get profile API using token
// -----------------------------
export const fetchStudentProfile = createAsyncThunk(
  "auth/fetchStudentProfile",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/Auth/profile");
      localStorage.setItem("student", JSON.stringify(response.data));
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch profile"
      );
    }
  }
);

const initialState = {
  token: null,
  student: null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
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
      .addCase(loginStudent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginStudent.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
      })
      .addCase(loginStudent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Fetch Profile
    builder
      .addCase(fetchStudentProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStudentProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.student = action.payload;
      })
      .addCase(fetchStudentProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Register Student
    builder
      .addCase(registerStudent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerStudent.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        // You may store success message if needed
        // state.successMessage = action.payload.message;
      })
      .addCase(registerStudent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout, setAuth } = authSlice.actions;
export default authSlice.reducer;
