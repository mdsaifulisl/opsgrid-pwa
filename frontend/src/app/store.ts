import { configureStore } from '@reduxjs/toolkit';
import businessReducer from "../features/businesses/businessSlice";
 

export const store = configureStore({
  reducer: {
    business: businessReducer,
    
  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;