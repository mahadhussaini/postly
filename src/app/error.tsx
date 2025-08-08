"use client";
import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // eslint-disable-next-line no-console
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen grid place-items-center p-6">
      <div className="max-w-md w-full space-y-3 text-center">
        <h1 className="text-2xl font-semibold">Something went wrong</h1>
        <p className="text-gray-600 break-words">{error.message}</p>
        <button className="border rounded px-3 py-1" onClick={() => reset()}>Try again</button>
      </div>
    </main>
  );
}

