import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/utils/axios";

// ==========================
//        ASYNC THUNKS
// ==========================

// 1. Get all courses
export const getAllCourses = createAsyncThunk(
  "courses/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get(`/course/all`);
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch courses"
      );
    }
  }
);

// 2. Get course by ID
export const getCourseById = createAsyncThunk(
  "courses/getById",
  async (courseId, { rejectWithValue }) => {
    try {
      const res = await api.get(`/course/${courseId}`);
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch course"
      );
    }
  }
);

// 3. Get courses by Semester ID
export const getCoursesBySemesterId = createAsyncThunk(
  "courses/getBySemester",
  async (semesterId, { rejectWithValue }) => {
    try {
      const res = await api.get(`/course/semester/${semesterId}`);
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch courses"
      );
    }
  }
);

// 4. Get courses for a student
export const getStudentCourses = createAsyncThunk(
  "courses/getStudentCourses",
  async (studentId, { rejectWithValue }) => {
    try {
      const res = await api.get(`/course/${studentId}/courses`);
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch student courses"
      );
    }
  }
);

// 5. Create a new course
export const createCourse = createAsyncThunk(
  "courses/createCourse",
  async (courseData, { rejectWithValue }) => {
    try {
      const res = await api.post(`/course`, courseData);
      return res.data; // { message: "Course created successfully" }
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to create course"
      );
    }
  }
);

// 6. Update an existing course
export const updateCourse = createAsyncThunk(
  "courses/updateCourse",
  async ({ courseId, updatedData }, { rejectWithValue }) => {
    try {
      console.log(courseId, updatedData);
      const res = await api.put(`/course/${courseId}`, updatedData);
      return { ...res.data, courseId, updatedData };
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to update course"
      );
    }
  }
);

// 7. Delete a course
export const deleteCourse = createAsyncThunk(
  "courses/deleteCourse",
  async (courseId, { rejectWithValue }) => {
    try {
      const res = await api.delete(`/course/${courseId}`);
      return { ...res.data, courseId }; // return the deleted courseId along with API message
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to delete course"
      );
    }
  }
);

// ==========================
//        INITIAL STATE
// ==========================
const initialState = {
  courses: [],
  selectedCourse: null,
  loading: false,
  error: null,
  success: null,
};

// ==========================
//          SLICE
// ==========================
const courseSlice = createSlice({
  name: "courses",
  initialState,
  reducers: {
    clearCourseState: (state) => {
      state.error = null;
      state.success = null;
      // optionally reset courses array if needed
      // state.courses = [];
    },
  },
  extraReducers: (builder) => {
    builder
      // GET ALL COURSES
      .addCase(getAllCourses.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(getAllCourses.fulfilled, (state, action) => {
        state.loading = false;
        state.courses = action.payload;
      })
      .addCase(getAllCourses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET COURSE BY ID
      .addCase(getCourseById.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(getCourseById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedCourse = action.payload;
      })
      .addCase(getCourseById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET COURSES BY SEMESTER
      .addCase(getCoursesBySemesterId.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(getCoursesBySemesterId.fulfilled, (state, action) => {
        state.loading = false;
        state.courses = action.payload;
      })
      .addCase(getCoursesBySemesterId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET STUDENT COURSES
      .addCase(getStudentCourses.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(getStudentCourses.fulfilled, (state, action) => {
        state.loading = false;
        state.courses = action.payload;
      })
      .addCase(getStudentCourses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // CREATE COURSE
      .addCase(createCourse.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(createCourse.fulfilled, (state, action) => {
        state.loading = false;
        state.success = action.payload.message || "Course created successfully";
        // optionally push the new course to courses array
        // state.courses.push(action.payload.course);
      })
      .addCase(createCourse.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // UPDATE COURSE
      .addCase(updateCourse.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(updateCourse.fulfilled, (state, action) => {
        state.loading = false;
        state.success = action.payload.message || "Course updated successfully";

        const index = state.courses.findIndex(
          (c) => c.courseId === action.payload.courseId
        );
        if (index !== -1) {
          state.courses[index] = {
            ...state.courses[index],
            ...action.payload.courseData,
          };
        }
      })
      .addCase(updateCourse.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // DELETE COURSE
      .addCase(deleteCourse.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(deleteCourse.fulfilled, (state, action) => {
        state.loading = false;
        state.success = action.payload.message || "Course deleted successfully";
        // Remove the deleted course from the courses array
        state.courses = state.courses.filter(
          (c) => c.courseId !== action.payload.courseId
        );
      })
      .addCase(deleteCourse.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

// ==========================
//       EXPORT REDUCER
// ==========================
export const { clearCourseState } = courseSlice.actions;
export default courseSlice.reducer;
