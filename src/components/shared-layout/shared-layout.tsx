import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Loader from '../loader/loader';

export default function SharedLayout() {
  return (
    <>
      {/* Header: FE-02 */}
      <main>
        <Suspense fallback={<Loader />}>
          <Outlet />
        </Suspense>
      </main>
      {/* Footer: FE-02 */}
    </>
  );
}
