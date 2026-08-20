import type { Metadata } from "next";
import Link from "next/link";
import { industries } from "@/lib/data";

export const metadata: Metadata = {
  title: "Websites for Different Local Businesses",
  description:
    "We build websites for restaurants, hair salons, dental clinics, cleaning companies, auto repair shops, pet grooming businesses, gyms and other local businesses.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="container-main section-padding">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="heading-1">Websites for Different Local Businesses</h1>
            <p className="mt-6 text-lg text-neutral-600">
              We build professional websites for a wide range of local business
              types. Each website is tailored to the needs of your industry.
            </p>
            <div className="mt-8">
              <Link href="/contact" className="btn-primary">
                Get a Free Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="group overflow-hidden rounded-xl border border-neutral-200 transition-shadow hover:shadow-md"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={industry.image}
                    alt={industry.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h2 className="text-lg font-semibold text-neutral-900">
                    {industry.name}
                  </h2>
                  <p className="mt-2 text-sm text-neutral-600">
                    {industry.shortDescription}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {industry.features.slice(0, 3).map((feature) => (
                      <span
                        key={feature}
                        className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-700"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-600">
                    Learn more
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
