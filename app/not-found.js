import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell flex min-h-[68vh] flex-col justify-center py-20">
      <p className="eyebrow">404 — Page not found</p>
      <h1 className="display mt-5 text-[clamp(3.5rem,9vw,7.5rem)]">
        Lost in
        <span className="block italic text-accent">deployment.</span>
      </h1>
      <p className="mt-6 max-w-md text-base leading-8 text-muted">
        The page you’re looking for doesn’t exist or has been moved. Let’s get
        you back to familiar ground.
      </p>
      <div className="mt-8">
        <Link href="/" className="btn btn-dark">
          Back to home
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </main>
  );
}
