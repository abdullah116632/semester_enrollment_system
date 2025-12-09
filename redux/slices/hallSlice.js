"use client";

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/utils/axios";

// =========================
// Async Thunks
// =========================

// 1. Create Hall
export const createHall = createAsyncThunk(
  "hall/createHall",
  async (hallData, { rejectWithValue }) => {
    try {
      const response = await api.post("/hall", hallData);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create hall"
      );
    }
  }
);

// 2. Update Hall
export const updateHall = createAsyncThunk(
  "hall/updateHall",
  async (hallData, { rejectWithValue }) => {
    try {
      const response = await api.patch("/hall", hallData);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update hall"
      );
    }
  }
);

// 3. Get All Halls
export const getAllHalls = createAsyncThunk(
  "hall/getAllHalls",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/Hall/all");
      return response.data;
    } catch (error) {
      console.log("err");
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch halls"
      );
    }
  }
);

// 4. Get Hall by ID
export const getHallById = createAsyncThunk(
  "hall/getHallById",
  async (hallId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/hall/${hallId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch hall"
      );
    }
  }
);

// 5. Get Hall by Hall Code
export const getHallByCode = createAsyncThunk(
  "hall/getHallByCode",
  async (hallCode, { rejectWithValue }) => {
    try {
      const response = await api.get(`/hall/code/${hallCode}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch hall by code"
      );
    }
  }
);

// =========================
// Slice
// =========================
const hallSlice = createSlice({
  name: "hall",
  initialState: {
    halls: [],
    selectedHall: null,
    loading: false,
    error: null,
    success: null,
  },
  reducers: {
    clearHallState: (state) => {
      state.error = null;
      state.success = null;
      state.selectedHall = null;
    },
  },
  extraReducers: (builder) => {
    // CREATE HALL
    builder.addCase(createHall.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.success = null;
    });
    builder.addCase(createHall.fulfilled, (state, action) => {
      state.loading = false;
      state.success = action.payload.message;
    });
    builder.addCase(createHall.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    // UPDATE HALL
    builder.addCase(updateHall.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.success = null;
    });
    builder.addCase(updateHall.fulfilled, (state, action) => {
      state.loading = false;
      state.success = action.payload.message;
    });
    builder.addCase(updateHall.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    // GET ALL HALLS
    builder.addCase(getAllHalls.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(getAllHalls.fulfilled, (state, action) => {
      state.loading = false;
      state.halls = action.payload;
    });
    builder.addCase(getAllHalls.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    // GET HALL BY ID
    builder.addCase(getHallById.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.selectedHall = null;
    });
    builder.addCase(getHallById.fulfilled, (state, action) => {
      state.loading = false;
      state.selectedHall = action.payload;
    });
    builder.addCase(getHallById.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    // GET HALL BY CODE
    builder.addCase(getHallByCode.pending, (state) => {
      state.loading = true;
      state.error = null;
    });

    builder.addCase(getHallByCode.fulfilled, (state, action) => {
      state.loading = false;
      state.selectedHall = action.payload;
    });

    builder.addCase(getHallByCode.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
  },
});

export const { clearHallState } = hallSlice.actions;
export default hallSlice.reducer;
