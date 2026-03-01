'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-cafe-cream">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-cafe-dark mb-4">Something went wrong!</h2>
        <p className="text-gray-600 mb-4">{error.message}</p>
        <button
          onClick={reset}
          className="bg-cafe-brown text-white px-6 py-2 rounded-lg hover:bg-cafe-dark transition"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

