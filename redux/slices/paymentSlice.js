import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "@/utils/axios";

export const initiatePayment = createAsyncThunk(
  "payment/initiate",
  async (payload, { rejectWithValue }) => {
    try {
        console.log("payload", payload);
      const res = await api.post(
        `/payment/initiate`,
        payload
      );
      console.log(res)
      return res.data;
    } catch (error) {
        console.log(error)
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const paymentSlice = createSlice({
  name: "payment",
  initialState: {
    loading: false,
    gatewayUrl: null,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(initiatePayment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(initiatePayment.fulfilled, (state, action) => {
        state.loading = false;
        state.gatewayUrl = action.payload.url;
      })
      .addCase(initiatePayment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default paymentSlice.reducer;
