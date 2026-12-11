import { signIn } from '../../redux/auth/auth-operations';
import { useAppDispatch } from '../../redux/hooks';
import type { SignInValues } from '../../types/auth';
import { signInSchema } from '../../utils/auth-schemas';
import AuthForm from '../auth-form/auth-form';
import FormField from '../form-field/form-field';

const INITIAL_VALUES: SignInValues = { email: '', password: '' };

export default function SignInForm() {
  const dispatch = useAppDispatch();

  return (
    <AuthForm
      initialValues={INITIAL_VALUES}
      validationSchema={signInSchema}
      submitLabel="Sign in"
      onSubmit={values => dispatch(signIn(values))}
    >
      <FormField name="email" label="Email*" type="email" autoComplete="email" />
      <FormField name="password" label="Password" type="password" autoComplete="current-password" />
    </AuthForm>
  );
}
