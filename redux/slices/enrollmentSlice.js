// store/enrollmentSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/utils/axios";

export const fetchEnrollmentByStudentId = createAsyncThunk(
  "enrollment/fetchByStudentId",
  async (studentId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/enrollment/${studentId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

const enrollmentSlice = createSlice({
  name: "enrollment",
  initialState: {
    enrollment: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchEnrollmentByStudentId.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchEnrollmentByStudentId.fulfilled, (state, action) => {
        state.loading = false;
        state.enrollment = action.payload;
      })
      .addCase(fetchEnrollmentByStudentId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default enrollmentSlice.reducer;
