import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Product = {
  id: string;
  title: string;
  price: number;
  image: string;
  rating: { rate: number; count: number };
  description?: string;
};

interface ProductsState {
  items: Product[];
}

const initialState: ProductsState = {
  items: [],
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setProducts(state, action: PayloadAction<Product[]>) {
      state.items = action.payload;
    },
  },
});

export const { setProducts } = productsSlice.actions;
export default productsSlice.reducer;
