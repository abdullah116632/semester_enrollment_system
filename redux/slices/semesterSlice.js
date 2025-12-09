import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/utils/axios";
// ===============================
// GET ALL SEMESTERS
// ===============================
export const getAllSemesters = createAsyncThunk(
  "semester/getAllSemesters",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/Semester/all");
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Failed to fetch semesters"
      );
    }
  }
);

// ===============================
// GET SEMESTER BY ID
// ===============================
export const getSemesterById = createAsyncThunk(
  "semester/getSemesterById",
  async (semesterId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/Semester/${semesterId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Failed to fetch semester"
      );
    }
  }
);

export const getSemestersByFacultyId = createAsyncThunk(
  "semester/fetchByFacultyId",
  async (facultyId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/semester/faculty/${facultyId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch semesters"
      );
    }
  }
);

// ===============================
// CREATE SEMESTER (SUPER_ADMIN ONLY)
// ===============================
export const createSemester = createAsyncThunk(
  "semester/createSemester",
  async (semesterData, { rejectWithValue }) => {
    try {
      console.log(semesterData);
      const response = await api.post("/Semester", semesterData);
      return response.data; // { message: "Created successfully" }
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create semester"
      );
    }
  }
);

// ===============================
// UPDATE SEMESTER (SUPER_ADMIN ONLY)
// ===============================
export const updateSemester = createAsyncThunk(
  "semester/updateSemester",
  async (semesterData, { rejectWithValue }) => {
    try {
      const response = await api.patch("/Semester", semesterData);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update semester"
      );
    }
  }
);

export const getSemesterByFacultyAndNumber = createAsyncThunk(
  "semester/getSemesterByFacultyAndNumber",
  async ({ facultyCode, semesterNumber }, { rejectWithValue }) => {
    try {
      console.log("Thunk called with:", facultyCode, semesterNumber);
      console.log("api call")
      const response = await api.get(
        `/Semester/${facultyCode}/${semesterNumber}`
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch semester"
      );
    }
  }
);

// ===============================
// SEMESTER SLICE
// ===============================
const semesterSlice = createSlice({
  name: "semester",
  initialState: {
    semesters: [],
    selectedSemester: null,
    loading: false,
    error: null,
    success: null,
  },
  reducers: {
    clearSemesterState: (state) => {
      state.error = null;
      state.success = null;
      state.selectedSemester = null;
      state.semesters = [];
    },
  },

  extraReducers: (builder) => {
    builder

      // ---------------------------
      // GET ALL SEMESTERS
      // ---------------------------
      .addCase(getAllSemesters.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllSemesters.fulfilled, (state, action) => {
        state.loading = false;
        state.semesters = action.payload;
      })
      .addCase(getAllSemesters.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ---------------------------
      // GET SEMESTER BY ID
      // ---------------------------
      .addCase(getSemesterById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getSemesterById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedSemester = action.payload;
      })
      .addCase(getSemesterById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ---------------------------
      // CREATE SEMESTER
      // ---------------------------
      .addCase(createSemester.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(createSemester.fulfilled, (state, action) => {
        state.loading = false;
        state.success = action.payload.message;
      })
      .addCase(createSemester.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ---------------------------
      // UPDATE SEMESTER
      // ---------------------------
      .addCase(updateSemester.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(updateSemester.fulfilled, (state, action) => {
        state.loading = false;
        state.success = action.payload.message;
      })
      .addCase(updateSemester.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(getSemestersByFacultyId.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getSemestersByFacultyId.fulfilled, (state, action) => {
        state.loading = false;
        state.semesters = action.payload; // store semesters
      })
      .addCase(getSemestersByFacultyId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(getSemesterByFacultyAndNumber.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getSemesterByFacultyAndNumber.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedSemester = action.payload;
      })
      .addCase(getSemesterByFacultyAndNumber.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearSemesterState } = semesterSlice.actions;
export default semesterSlice.reducer;
