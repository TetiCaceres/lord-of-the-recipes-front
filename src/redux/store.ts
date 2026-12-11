import { combineReducers, configureStore, type UnknownAction } from '@reduxjs/toolkit';
import authReducer from './auth/auth-slice';
import { saveAuth } from './auth/auth-storage';
import catalogReducer from './catalog/catalog-slice';
import modalReducer from './modal/modal-slice';
import { configureApi } from '../services/api';

const RESET_STORE = 'app/resetStore';

const appReducer = combineReducers({
  auth: authReducer,
  catalog: catalogReducer,
  modal: modalReducer,
});

const rootReducer = (state: ReturnType<typeof appReducer> | undefined, action: UnknownAction) =>
  appReducer(action.type === RESET_STORE ? undefined : state, action);

export const store = configureStore({ reducer: rootReducer });

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Повний вихід: очищає localStorage і скидає весь redux store.
// Викликається в LogOutModal незалежно від відповіді бекенду.
export function resetStore() {
  try {
    localStorage.clear();
  } catch {
    // localStorage може бути недоступний, це не критично
  }
  store.dispatch({ type: RESET_STORE });
}

// токен і користувач зберігаються між перезавантаженнями сторінки
store.subscribe(() => {
  saveAuth(store.getState().auth);
});

configureApi({
  getToken: () => store.getState().auth.token,
  onUnauthorized: resetStore,
});
