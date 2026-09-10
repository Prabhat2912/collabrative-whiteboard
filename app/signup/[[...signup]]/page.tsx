import { SignUp } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth/auth-shell";
import { clerkAppearance } from "@/lib/clerk-appearance";

export const metadata = {
  title: "Sign up | Boards",
  description: "Create a free Boards workspace for your class, club, or team.",
};

const SignUpPage = async () => {
  const { userId } = await auth();
  if (userId) redirect("/");

  return (
    <AuthShell>
      <SignUp
        routing='hash'
        signInUrl='/signin'
        fallbackRedirectUrl='/'
        appearance={clerkAppearance}
        fallback={
          <div className='flex items-center justify-center rounded-2xl border border-border bg-card px-6 py-10 text-sm text-muted-foreground shadow-[0_1px_2px_rgb(24_24_27/0.05),0_4px_12px_-4px_rgb(24_24_27/0.1)]'>
            <span className='mr-2.5 h-4 w-4 rounded-full border-2 border-zinc-300 border-t-indigo-600 animate-spin' aria-hidden />
            Loading secure sign-up…
          </div>
        }
      />
    </AuthShell>
  );
};

export default SignUpPage;
