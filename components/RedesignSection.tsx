import Link from "next/link";

export default function RedesignSection() {
  return (
    <section className="section-padding bg-neutral-900 text-white">
      <div className="container-main">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Text */}
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Already Have a Website?
            </h2>
            <p className="mt-6 text-lg text-neutral-300">
              If your current website looks outdated, loads slowly or does not
              work well on mobile devices, we can redesign it with a cleaner and
              more modern structure.
            </p>
            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-neutral-900 transition-colors hover:bg-neutral-100"
              >
                Request a Website Review
              </Link>
            </div>
          </div>

          {/* Image comparison */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="mb-2 text-xs font-medium uppercase text-neutral-400">
                Before
              </p>
              <div className="overflow-hidden rounded-xl border border-neutral-700">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/redesign-old.jpg"
                  alt="Outdated website example"
                  className="aspect-[3/4] w-full object-cover opacity-60 grayscale"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="pt-8">
              <p className="mb-2 text-xs font-medium uppercase text-brand-400">
                After
              </p>
              <div className="overflow-hidden rounded-xl border border-neutral-600 shadow-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/redesign-new.jpg"
                  alt="Modern website redesign"
                  className="aspect-[3/4] w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
