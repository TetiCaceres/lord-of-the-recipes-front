import { createSlice } from '@reduxjs/toolkit';
import { fetchAreas, fetchCategories, fetchIngredients } from './catalog-operations';
import type { Area, Category, Ingredient } from '../../types/catalog';

type Status = 'idle' | 'loading' | 'succeeded' | 'failed';

interface ListState<T> {
  items: T[];
  status: Status;
}

interface CatalogState {
  categories: ListState<Category>;
  areas: ListState<Area>;
  ingredients: ListState<Ingredient>;
}

const initialState: CatalogState = {
  categories: { items: [], status: 'idle' },
  areas: { items: [], status: 'idle' },
  ingredients: { items: [], status: 'idle' },
};

// status === 'idle' означає, що список ще не завантажували: так уникаємо зайвих запитів
const catalogSlice = createSlice({
  name: 'catalog',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchCategories.pending, state => {
        state.categories.status = 'loading';
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = { items: action.payload, status: 'succeeded' };
      })
      .addCase(fetchCategories.rejected, state => {
        state.categories.status = 'failed';
      })
      .addCase(fetchAreas.pending, state => {
        state.areas.status = 'loading';
      })
      .addCase(fetchAreas.fulfilled, (state, action) => {
        state.areas = { items: action.payload, status: 'succeeded' };
      })
      .addCase(fetchAreas.rejected, state => {
        state.areas.status = 'failed';
      })
      .addCase(fetchIngredients.pending, state => {
        state.ingredients.status = 'loading';
      })
      .addCase(fetchIngredients.fulfilled, (state, action) => {
        state.ingredients = { items: action.payload, status: 'succeeded' };
      })
      .addCase(fetchIngredients.rejected, state => {
        state.ingredients.status = 'failed';
      });
  },
});

export default catalogSlice.reducer;
