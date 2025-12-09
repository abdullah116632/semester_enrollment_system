import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import adminAuthReducer from "./slices/adminAuthSlice"
import hallReducer from "./slices/hallSlice"
import facultyReducer from "./slices/facultySlice"
import semesterReducer from "./slices/semesterSlice"
import courseReducer from "./slices/courseSlice"
import enrollmentReducer from "./slices/enrollmentSlice"
import enrollmentRequestreducer from "./slices/EnrollmentRequestSlice"
import admitReducer from "./slices/admitSlice"

export const store = configureStore({
  reducer: {
    auth: authReducer,
    adminAuth: adminAuthReducer,
    hall: hallReducer,
    faculty: facultyReducer,
    semester: semesterReducer,
    course: courseReducer,
    enrollment: enrollmentReducer,
    enrollmentRequest: enrollmentRequestreducer,
    admit: admitReducer
  },
});
