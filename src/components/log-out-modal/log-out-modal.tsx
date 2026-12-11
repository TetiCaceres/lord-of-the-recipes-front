import { useNavigate } from 'react-router-dom';
import { logOut } from '../../redux/auth/auth-operations';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { selectIsModalLocked } from '../../redux/modal/modal-selectors';
import { closeModal, lockModal } from '../../redux/modal/modal-slice';
import { resetStore } from '../../redux/store';
import Button from '../button/button';
import ModalTitle from '../modal-title/modal-title';
import styles from './log-out-modal.module.css';

export default function LogOutModal() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const isPending = useAppSelector(selectIsModalLocked);

  const handleLogOut = async () => {
    dispatch(lockModal());
    await dispatch(logOut());
    resetStore();
    navigate('/', { replace: true });
  };

  return (
    <div className={styles.content}>
      <ModalTitle>Are you logging out?</ModalTitle>
      <p className={styles.text}>You can always log back in at any time.</p>
      <div className={styles.buttons}>
        <Button disabled={isPending} onClick={handleLogOut}>
          Log out
        </Button>
        <Button variant="outline" disabled={isPending} onClick={() => dispatch(closeModal())}>
          Cancel
        </Button>
      </div>
    </div>
  );
}
