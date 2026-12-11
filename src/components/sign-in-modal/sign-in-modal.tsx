import { useAppDispatch } from '../../redux/hooks';
import { openModal } from '../../redux/modal/modal-slice';
import AuthModalContent from '../auth-modal-content/auth-modal-content';
import SignInForm from '../sign-in-form/sign-in-form';

export default function SignInModal() {
  const dispatch = useAppDispatch();

  return (
    <AuthModalContent
      title="Sign in"
      hint="Don't have an account?"
      switchLabel="Create an account"
      onSwitch={() => dispatch(openModal('sign-up'))}
    >
      <SignInForm />
    </AuthModalContent>
  );
}
