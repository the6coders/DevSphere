import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";

import AuthLayout from "@/components/auth/AuthLayout";
import AuthCard from "@/components/auth/AuthCard";
import SocialLoginButton from "@/components/auth/SocialLoginButton";
import EmailLoginForm from "@/components/auth/EmailLoginForm";
import AuthQuote from "@/components/auth/AuthQuote";
import Divider from "@/components/auth/Divider";

const Login = () => {
  const [showEmailForm, setShowEmailForm] = useState(false);

  return (
    <AuthLayout>
      <div className="w-full max-w-107.5  grid grid-cols-1 items-center justify-center">
        <AuthCard>
          {/* Heading */}
          <h1 className="text-white text-lg font-bold text-center mb-5 leading-snug tracking-tight">Sign in or create an account</h1>

          {/* Social login buttons */}
          <div className="space-y-3" role="group" aria-label="Social sign-in options">
            <SocialLoginButton icon={FcGoogle} label="Continue with Google" badge="Last used" />
            <SocialLoginButton icon={FaGithub} label="Continue with GitHub" />
            <SocialLoginButton icon={FaLinkedin} label="Continue with LinkedIn" iconClassName="text-[#0A66C2]" />
          </div>

          {/* Divider */}
          <div className="my-3">
            <Divider />
          </div>

          {/* Email toggle button */}
          <button
            type="button"
            onClick={() => setShowEmailForm((prev) => !prev)}
            aria-expanded={showEmailForm}
            aria-controls="email-login-form"
            className="w-full flex items-center justify-center gap-2.5 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-semibold py-2 px-2 rounded-xl transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#161c27] text-sm"
          >
            <MdOutlineEmail className="text-lg shrink-0" aria-hidden="true" />
            Continue with Email
          </button>

          {/* Expandable email form */}
          <div id="email-login-form">{showEmailForm && <EmailLoginForm />}</div>
        </AuthCard>

        {/* Quote section */}
        <AuthQuote />
      </div>
    </AuthLayout>
  );
};

export default Login;
