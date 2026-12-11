import { lazy, Suspense, useCallback, useEffect } from 'react';
import toast from 'react-hot-toast';
import { useLocation, useNavigationType } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { selectActiveModal } from '../../redux/modal/modal-selectors';
import { closeModal } from '../../redux/modal/modal-slice';
import type { ModalName } from '../../types/modal';
import ErrorBoundary from '../error-boundary/error-boundary';
import Loader from '../loader/loader';
import Modal from '../modal/modal';

const SignInModal = lazy(() => import('../sign-in-modal/sign-in-modal'));
const SignUpModal = lazy(() => import('../sign-up-modal/sign-up-modal'));
const LogOutModal = lazy(() => import('../log-out-modal/log-out-modal'));

const MODALS: Record<ModalName, { label: string; Content: typeof SignInModal }> = {
  'sign-in': { label: 'Sign in', Content: SignInModal },
  'sign-up': { label: 'Sign up', Content: SignUpModal },
  'log-out': { label: 'Log out', Content: LogOutModal },
};

export default function ModalRoot() {
  const dispatch = useAppDispatch();
  const activeModal = useAppSelector(selectActiveModal);
  const { key: locationKey } = useLocation();
  const navigationType = useNavigationType();
  const handleClose = useCallback(() => dispatch(closeModal()), [dispatch]);

  useEffect(() => {
    if (navigationType === 'POP') {
      dispatch(closeModal());
    }
  }, [dispatch, locationKey, navigationType]);

  const handleError = () => {
    toast.error('Something went wrong. Please refresh the page');
    dispatch(closeModal());
  };

  if (!activeModal) {
    return null;
  }

  const { label, Content } = MODALS[activeModal];

  return (
    <ErrorBoundary key={activeModal} onError={handleError}>
      <Modal label={label} onClose={handleClose}>
        <Suspense fallback={<Loader />}>
          <Content />
        </Suspense>
      </Modal>
    </ErrorBoundary>
  );
}
