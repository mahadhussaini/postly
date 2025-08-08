"use client";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html>
      <body>
        <main className="min-h-screen grid place-items-center p-6">
          <div className="max-w-md w-full space-y-3 text-center">
            <h1 className="text-2xl font-semibold">App Error</h1>
            <p className="text-gray-600 break-words">{error.message}</p>
            <button className="border rounded px-3 py-1" onClick={() => reset()}>Reload</button>
          </div>
        </main>
      </body>
    </html>
  );
}

