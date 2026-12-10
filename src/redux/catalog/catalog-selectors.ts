import type { RootState } from '../store';

export const selectCategories = (state: RootState) => state.catalog.categories;
export const selectAreas = (state: RootState) => state.catalog.areas;
export const selectIngredients = (state: RootState) => state.catalog.ingredients;
