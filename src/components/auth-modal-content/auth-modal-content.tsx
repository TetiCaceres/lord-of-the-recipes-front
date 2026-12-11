import type { ReactNode } from 'react';
import ModalTitle from '../modal-title/modal-title';
import styles from './auth-modal-content.module.css';

interface AuthModalContentProps {
  title: string;
  hint: string;
  switchLabel: string;
  onSwitch: () => void;
  children: ReactNode;
}

export default function AuthModalContent({
  title,
  hint,
  switchLabel,
  onSwitch,
  children,
}: AuthModalContentProps) {
  return (
    <>
      <ModalTitle>{title}</ModalTitle>
      <div className={styles.body}>{children}</div>
      <p className={styles.hint}>
        {hint}{' '}
        <button type="button" className={styles.switch} onClick={onSwitch}>
          {switchLabel}
        </button>
      </p>
    </>
  );
}
