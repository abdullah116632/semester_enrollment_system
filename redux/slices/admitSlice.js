// redux/slices/admitSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/utils/axios";

// ⭐ 1. Async thunk — Fetch ALL Admit Cards by StudentId
export const fetchAdmitCards = createAsyncThunk(
  "admit/fetchAdmitCards",
  async (studentId, { rejectWithValue }) => {
    try {
      const res = await api.get(`/AdmitCard/student/${studentId}`);
      console.log(res.data)
      return res.data; // Array of admit cards
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch admit cards."
      );
    }
  }
);

// ⭐ 2. Slice
const admitSlice = createSlice({
  name: "admit",
  initialState: {
    admitCards: [], // store array now
    loading: false,
    error: null,
  },

  reducers: {
    clearAdmit: (state) => {
      state.admitCards = [];
      state.error = null;
      state.loading = false;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchAdmitCards.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAdmitCards.fulfilled, (state, action) => {
        state.loading = false;
        state.admitCards = action.payload; // assign array
      })
      .addCase(fetchAdmitCards.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearAdmit } = admitSlice.actions;

export default admitSlice.reducer;
