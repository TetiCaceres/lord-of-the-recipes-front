import { useEffect, useRef, type ReactNode } from 'react';
import { Form, Formik } from 'formik';
import toast from 'react-hot-toast';
import type { ObjectSchema } from 'yup';
import { useAppDispatch } from '../../redux/hooks';
import { closeModal } from '../../redux/modal/modal-slice';
import { getErrorMessage } from '../../utils/get-error-message';
import Button from '../button/button';
import styles from './auth-form.module.css';

interface AuthRequest {
  abort: () => void;
  unwrap: () => Promise<unknown>;
}

interface AuthFormProps<T extends object> {
  initialValues: T;
  validationSchema: ObjectSchema<T>;
  submitLabel: string;
  onSubmit: (values: T) => AuthRequest;
  children: ReactNode;
}

export default function AuthForm<T extends object>({
  initialValues,
  validationSchema,
  submitLabel,
  onSubmit,
  children,
}: AuthFormProps<T>) {
  const dispatch = useAppDispatch();
  const requestRef = useRef<AuthRequest | null>(null);

  useEffect(
    () => () => {
      requestRef.current?.abort();
      requestRef.current = null;
    },
    [],
  );

  const handleSubmit = async (values: T) => {
    const request = onSubmit(validationSchema.cast(values) as T);
    requestRef.current = request;

    try {
      await request.unwrap();
      dispatch(closeModal());
    } catch (error) {
      if (requestRef.current === request) {
        toast.error(typeof error === 'string' ? error : getErrorMessage(error));
      }
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      validateOnChange={false}
      validateOnBlur={false}
      onSubmit={handleSubmit}
    >
      {({ values, isSubmitting }) => (
        <Form className={styles.form} noValidate>
          <div className={styles.fields}>{children}</div>
          <Button
            type="submit"
            variant={Object.values(values).every(Boolean) ? 'primary' : 'muted'}
            disabled={isSubmitting}
          >
            {submitLabel}
          </Button>
        </Form>
      )}
    </Formik>
  );
}
