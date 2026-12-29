import AuthScreenShell from "./components/auth-screen-shell";
import { SignInForm } from "./components/sign-in-form";

export default function SignIn() {
  return (
    <AuthScreenShell>
      <SignInForm />
    </AuthScreenShell>
  );
}
