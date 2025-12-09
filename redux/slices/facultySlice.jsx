import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/utils/axios";

// 1. Get All Faculties
export const getAllFaculties = createAsyncThunk(
  "faculty/getAllFaculties",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/Faculty/all");
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch faculties"
      );
    }
  }
);

// 2. Get Faculty by ID
export const getFacultyById = createAsyncThunk(
  "faculty/getFacultyById",
  async (facultyId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/Faculty/${facultyId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch faculty"
      );
    }
  }
);

// 3. Create Faculty
export const createFaculty = createAsyncThunk(
  "faculty/createFaculty",
  async (facultyData, { rejectWithValue }) => {
    try {
      console.log(facultyData);
      const response = await api.post("/Faculty", facultyData);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create faculty"
      );
    }
  }
);

// 4. Update Faculty
export const updateFaculty = createAsyncThunk(
  "faculty/updateFaculty",
  async (facultyData, { rejectWithValue }) => {
    try {
      const response = await api.patch("/Faculty", facultyData);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update faculty"
      );
    }
  }
);

// 5. Get Faculty by Code
export const getFacultyByCode = createAsyncThunk(
  "faculty/getFacultyByCode",
  async (facultyCode, { rejectWithValue }) => {
    try {
      const response = await api.get(`/Faculty/code/${facultyCode}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch faculty"
      );
    }
  }
);

const facultySlice = createSlice({
  name: "faculty",
  initialState: {
    allFaculties: [],
    selectedFaculty: null,
    loading: false,
    error: null,
    success: null,
  },
  reducers: {
    clearFacultyState: (state) => {
      state.error = null;
      state.success = null;
      state.selectedFaculty = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Get All Faculties
      .addCase(getAllFaculties.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllFaculties.fulfilled, (state, action) => {
        state.loading = false;
        state.allFaculties = action.payload;
      })
      .addCase(getAllFaculties.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Get Faculty by ID
      .addCase(getFacultyById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getFacultyById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedFaculty = action.payload;
      })
      .addCase(getFacultyById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create Faculty
      .addCase(createFaculty.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(createFaculty.fulfilled, (state, action) => {
        state.loading = false;
        state.success =
          action.payload.message || "Faculty created successfully";
      })
      .addCase(createFaculty.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update Faculty
      .addCase(updateFaculty.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(updateFaculty.fulfilled, (state, action) => {
        state.loading = false;
        state.success =
          action.payload.message || "Faculty updated successfully";
      })
      .addCase(updateFaculty.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // GET FACULTY BY CODE
    builder
      .addCase(getFacultyByCode.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getFacultyByCode.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedFaculty = action.payload;
      })
      .addCase(getFacultyByCode.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearFacultyState } = facultySlice.actions;
export default facultySlice.reducer;
