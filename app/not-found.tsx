import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#F7F6F2] px-6">
      <div className="max-w-md text-center space-y-4">
        <p className="font-mono text-sm text-[#14532D]">404</p>
        <h1 className="font-display text-3xl font-semibold text-[#141A1F]">
          Page not found
        </h1>
        <p className="text-sm text-[#525B63]">
          The requested EcoSolver page could not be located.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors"
          >
            Return to EcoSolver
          </Link>
        </div>
      </div>
    </main>
  );
}
