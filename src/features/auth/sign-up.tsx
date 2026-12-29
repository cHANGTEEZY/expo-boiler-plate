import AuthScreenShell from "./components/auth-screen-shell";
import { SignUpForm } from "./components/sign-up-form";

export default function SignUp() {
  return (
    <AuthScreenShell>
      <SignUpForm />
    </AuthScreenShell>
  );
}
