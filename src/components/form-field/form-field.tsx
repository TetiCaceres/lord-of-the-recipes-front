import { useId, useState, type ChangeEvent } from 'react';
import { useField } from 'formik';
import Icon from '../icon/icon';
import styles from './form-field.module.css';

interface FormFieldProps {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'password';
  autoComplete?: string;
}

export default function FormField({ name, label, type = 'text', autoComplete }: FormFieldProps) {
  const [field, meta, helpers] = useField<string>(name);
  const [isVisible, setIsVisible] = useState(false);
  const id = useId();
  const errorId = `${id}-error`;
  const isPassword = type === 'password';
  const hasError = Boolean(meta.touched && meta.error);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    field.onChange(event);
    helpers.setError(undefined);
  };

  return (
    <div>
      <div className={styles.control}>
        <label className="visually-hidden" htmlFor={id}>
          {label}
        </label>
        <input
          {...field}
          id={id}
          className={`${styles.input} ${isPassword ? styles.password : ''}`}
          type={isPassword && isVisible ? 'text' : type}
          placeholder={label}
          autoComplete={autoComplete}
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : undefined}
          onChange={handleChange}
        />
        {isPassword && (
          <button
            type="button"
            className={styles.toggle}
            aria-label={isVisible ? 'Hide password' : 'Show password'}
            onClick={() => setIsVisible(visible => !visible)}
          >
            <Icon name={isVisible ? 'eye' : 'eye-off'} size={20} className={styles.icon} />
          </button>
        )}
      </div>
      {hasError && (
        <p id={errorId} className={styles.error} role="alert">
          {meta.error}
        </p>
      )}
    </div>
  );
}
