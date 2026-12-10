import { createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/get-error-message';
import type { Area, Category, Ingredient } from '../../types/catalog';

function createFetchListThunk<T>(type: string, url: string) {
  return createAsyncThunk<T[], void, { rejectValue: string }>(
    type,
    async (_, { rejectWithValue }) => {
      try {
        // Формат відповіді (масив) узгодити з BE-02
        const { data } = await api.get<T[]>(url);
        return data;
      } catch (error) {
        return rejectWithValue(getErrorMessage(error));
      }
    },
  );
}

export const fetchCategories = createFetchListThunk<Category>(
  'catalog/fetchCategories',
  '/categories',
);
export const fetchAreas = createFetchListThunk<Area>('catalog/fetchAreas', '/areas');
export const fetchIngredients = createFetchListThunk<Ingredient>(
  'catalog/fetchIngredients',
  '/ingredients',
);
