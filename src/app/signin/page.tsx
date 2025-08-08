"use client";
import { signIn } from "next-auth/react";

export default function SignInPage() {
  return (
    <main className="min-h-screen grid place-items-center p-8">
      <div className="w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-semibold text-center">Sign in to Postly</h1>
        <button
          className="w-full rounded-md bg-black text-white px-4 py-2"
          onClick={() => signIn("google")}
        >
          Continue with Google
        </button>
        <button
          className="w-full rounded-md border px-4 py-2"
          onClick={() => signIn("credentials", { email: "dev@postly.local", redirect: true })}
        >
          Dev Login
        </button>
        <button
          className="w-full rounded-md border px-4 py-2"
          onClick={() => signIn("email")}
        >
          Continue with Email
        </button>
      </div>
    </main>
  );
}

