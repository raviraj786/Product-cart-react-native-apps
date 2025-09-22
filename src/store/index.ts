import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './slices/cartSlice';
import productsReducer from "./slices/productsSlice";
import usersReducer from './slices/usersSlice';


export const store = configureStore({
  reducer: {
    cart: cartReducer,
    users: usersReducer,
    products: productsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
