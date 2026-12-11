import type { ReactNode } from 'react';
import styles from './main-title.module.css';

interface MainTitleProps {
  children: ReactNode;
  as?: 'h1' | 'h2' | 'h3';
}

export default function MainTitle({ children, as: Tag = 'h1' }: MainTitleProps) {
  return <Tag className={styles.title}>{children}</Tag>;
}
