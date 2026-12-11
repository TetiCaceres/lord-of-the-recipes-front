import { signUp } from '../../redux/auth/auth-operations';
import { useAppDispatch } from '../../redux/hooks';
import type { SignUpValues } from '../../types/auth';
import { signUpSchema } from '../../utils/auth-schemas';
import AuthForm from '../auth-form/auth-form';
import FormField from '../form-field/form-field';

const INITIAL_VALUES: SignUpValues = { name: '', email: '', password: '' };

export default function SignUpForm() {
  const dispatch = useAppDispatch();

  return (
    <AuthForm
      initialValues={INITIAL_VALUES}
      validationSchema={signUpSchema}
      submitLabel="Create"
      onSubmit={values => dispatch(signUp(values))}
    >
      <FormField name="name" label="Name*" autoComplete="name" />
      <FormField name="email" label="Email*" type="email" autoComplete="email" />
      <FormField name="password" label="Password" type="password" autoComplete="new-password" />
    </AuthForm>
  );
}
