import type { ReactNode } from 'react';
import styles from './modal-title.module.css';

interface ModalTitleProps {
  children: ReactNode;
}

export default function ModalTitle({ children }: ModalTitleProps) {
  return <h2 className={styles.title}>{children}</h2>;
}
