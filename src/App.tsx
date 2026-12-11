import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import SharedLayout from './components/shared-layout/shared-layout';
import ModalRoot from './components/modal-root/modal-root';
import PrivateRoute from './components/private-route/private-route';

const HomePage = lazy(() => import('./pages/home/home-page'));
const RecipePage = lazy(() => import('./pages/recipe/recipe-page'));
const AddRecipePage = lazy(() => import('./pages/add-recipe/add-recipe-page'));
const UserPage = lazy(() => import('./pages/user/user-page'));
const NotFoundPage = lazy(() => import('./pages/not-found/not-found-page'));

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<SharedLayout />}>
          <Route index element={<HomePage />} />
          <Route path="recipe/:id" element={<RecipePage />} />
          <Route
            path="recipe/add"
            element={
              <PrivateRoute>
                <AddRecipePage />
              </PrivateRoute>
            }
          />
          <Route
            path="user/:id"
            element={
              <PrivateRoute>
                <UserPage />
              </PrivateRoute>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
      <ModalRoot />
      <Toaster position="top-right" />
    </>
  );
}
