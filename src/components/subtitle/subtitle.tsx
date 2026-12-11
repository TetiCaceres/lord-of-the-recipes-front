import type { ReactNode } from 'react';
import styles from './subtitle.module.css';

interface SubtitleProps {
  children: ReactNode;
}

export default function Subtitle({ children }: SubtitleProps) {
  return <p className={styles.subtitle}>{children}</p>;
}
