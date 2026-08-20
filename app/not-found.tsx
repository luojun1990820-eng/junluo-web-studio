import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section-padding">
      <div className="container-main">
        <div className="mx-auto max-w-xl text-center">
          <h1 className="heading-1">404</h1>
          <p className="mt-4 text-lg text-neutral-600">
            The page you are looking for does not exist or has been moved.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/" className="btn-primary">
              Back to Home
            </Link>
            <Link href="/contact" className="btn-secondary">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
