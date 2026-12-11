import { Link } from 'react-router-dom';
import styles from './path-info.module.css';

interface PathInfoProps {
  current: string;
}

export default function PathInfo({ current }: PathInfoProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={styles.list}>
        <li className={styles.item}>
          <Link className={styles.link} to="/">
            Home
          </Link>
          <span aria-hidden="true">/</span>
        </li>
        <li className={styles.current} aria-current="page">
          {current}
        </li>
      </ol>
    </nav>
  );
}
