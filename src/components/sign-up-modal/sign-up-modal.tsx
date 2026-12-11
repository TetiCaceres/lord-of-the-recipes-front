import { useAppDispatch } from '../../redux/hooks';
import { openModal } from '../../redux/modal/modal-slice';
import AuthModalContent from '../auth-modal-content/auth-modal-content';
import SignUpForm from '../sign-up-form/sign-up-form';

export default function SignUpModal() {
  const dispatch = useAppDispatch();

  return (
    <AuthModalContent
      title="Sign up"
      hint="I already have an account?"
      switchLabel="Sign in"
      onSwitch={() => dispatch(openModal('sign-in'))}
    >
      <SignUpForm />
    </AuthModalContent>
  );
}
