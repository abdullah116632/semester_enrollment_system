import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/utils/axios";

// ------------------------------------------
// 1️⃣ Fetch all enrollment requests (Admin)
// ------------------------------------------
export const fetchAllAdminRequests = createAsyncThunk(
  "admin/fetchAllAdminRequests",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/Enrollment/all");
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to load admin requests"
      );
    }
  }
);

// --------------------------------------------------------------
// 2️⃣ Update IsAdminChecked = true + auto-generate AdmitCard
// --------------------------------------------------------------
export const updateAdminCheck = createAsyncThunk(
  "admin/updateAdminCheck",
  async (requestId, { rejectWithValue }) => {
    try {
      const response = await api.put(`/Enrollment/admin-check/${requestId}`);
      return { requestId }; // we just return ID to update UI
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update admin check"
      );
    }
  }
);

const initialState = {
  requests: [],
  loading: false,
  error: null,
  success: null,
};

const adminRequestSlice = createSlice({
  name: "adminRequests",
  initialState,
  reducers: {
    clearAdminMessages: (state) => {
      state.success = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // ------------------------------------------
    // Fetch Requests
    // ------------------------------------------
    builder
      .addCase(fetchAllAdminRequests.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllAdminRequests.fulfilled, (state, action) => {
        state.loading = false;
        state.requests = action.payload;
      })
      .addCase(fetchAllAdminRequests.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // ------------------------------------------
    // Update Request (Admin Checked)
    // ------------------------------------------
    builder
      .addCase(updateAdminCheck.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateAdminCheck.fulfilled, (state, action) => {
        state.loading = false;
        state.success = "Admin check updated successfully";

        // Update specific request locally
        const id = action.payload.requestId;
        const index = state.requests.findIndex((r) => r.id === id);
        if (index !== -1) {
          state.requests[index].isAdminChecked = true;
        }
      })
      .addCase(updateAdminCheck.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearAdminMessages } = adminRequestSlice.actions;
export default adminRequestSlice.reducer;
