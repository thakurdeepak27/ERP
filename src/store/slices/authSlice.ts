import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
  name: 'auth',
  initialState:0,
  reducers: {
    setCredentials: (
      state,
    ) => {
     
    },
  },
});

export const { setCredentials} = authSlice.actions;
export default authSlice.reducer; 