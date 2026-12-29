import { getIngredientsApi } from '@api';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import type { RootState } from '../services/store';
import type { TIngredient } from '@utils-types';

export type IngredientData = {
  ingredients: TIngredient[];
  loading: boolean;
  error: string | null;
};

export const initialState: IngredientData = {
  ingredients: [],
  loading: false,
  error: null,
};

export const getIngredients = createAsyncThunk('ingredient/get', getIngredientsApi);

const ingredientSlice = createSlice({
  name: 'ingredients',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getIngredients.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(getIngredients.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message!;
    });
    builder.addCase(getIngredients.fulfilled, (state, action) => {
      state.loading = false;
      state.ingredients = action.payload;
    });
  },
});

export const getIngredientData = (state: RootState): IngredientData => state.ingredients;

export default ingredientSlice.reducer;
