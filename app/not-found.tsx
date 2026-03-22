import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center">
        <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary mb-4">
          404
        </p>
        <h1 className="font-display font-bold text-3xl md:text-4xl text-ink tracking-tight mb-4">
          Page not found
        </h1>
        <p className="text-ink-muted mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex px-6 py-3 rounded-lg bg-primary text-white font-medium text-sm hover:bg-primary-hover transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
