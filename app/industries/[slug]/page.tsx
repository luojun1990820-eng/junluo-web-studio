import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { industries, type Industry } from "@/lib/data";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return industries.map((industry) => ({
    slug: industry.slug,
  }));
}

export function generateMetadata({ params }: Props): Metadata {
  const industry = industries.find((i) => i.slug === params.slug);
  if (!industry) return {};

  return {
    title: `Website Design for ${industry.name}`,
    description: industry.shortDescription,
    alternates: { canonical: `/industries/${industry.slug}` },
  };
}

export default function IndustryDetailPage({ params }: Props) {
  const industry: Industry | undefined = industries.find(
    (i) => i.slug === params.slug
  );

  if (!industry) {
    notFound();
  }

  const otherIndustries = industries.filter((i) => i.slug !== industry.slug);

  return (
    <>
      {/* Hero */}
      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="container-main section-padding">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <Link
                href="/industries"
                className="mb-4 inline-flex items-center gap-1 text-sm text-neutral-500 hover:text-neutral-900"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
                All Industries
              </Link>
              <h1 className="heading-2">{industry.name}</h1>
              <p className="mt-4 text-lg text-neutral-600">
                {industry.description}
              </p>
              <div className="mt-8">
                <Link href="/contact" className="btn-primary">
                  Get a Free Demo
                </Link>
              </div>
            </div>
            <div className="overflow-hidden rounded-xl border border-neutral-200 shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={industry.image}
                alt={industry.name}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Business Types */}
      <section className="section-padding">
        <div className="container-main">
          <h2 className="heading-3">Business Types We Build For</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {industry.businessTypes.map((type) => (
              <span
                key={type}
                className="rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700"
              >
                {type}
              </span>
            ))}
          </div>

          {/* Gallery */}
          {industry.gallery.length > 0 && (
            <div className="mt-10">
              <h3 className="text-lg font-semibold text-neutral-900">Industry Gallery</h3>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {industry.gallery.map((img, idx) => (
                  <div
                    key={idx}
                    className="aspect-[4/3] overflow-hidden rounded-xl border border-neutral-200"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img}
                      alt={`${industry.name} example ${idx + 1}`}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Features */}
      <section className="section-padding bg-neutral-50">
        <div className="container-main">
          <h2 className="heading-3">Website Features for {industry.name}</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industry.features.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white p-5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50">
                  <svg
                    className="h-5 w-5 text-brand-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-neutral-900">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-main">
          <div className="rounded-2xl border border-neutral-200 bg-gradient-to-br from-neutral-50 to-brand-50 p-8 text-center sm:p-12 lg:p-16">
            <h2 className="heading-3">
              Need a Website for Your {industry.name} Business?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-neutral-600">
              Get a free demo and see how your business can look online.
            </p>
            <div className="mt-8">
              <Link href="/contact" className="btn-primary">
                Get a Free Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Other Industries */}
      <section className="section-padding bg-neutral-50">
        <div className="container-main">
          <h2 className="heading-3">Other Industries</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherIndustries.slice(0, 6).map((other) => (
              <Link
                key={other.slug}
                href={`/industries/${other.slug}`}
                className="rounded-lg border border-neutral-200 bg-white p-4 transition-shadow hover:shadow-md"
              >
                <h3 className="text-sm font-semibold text-neutral-900">
                  {other.name}
                </h3>
                <p className="mt-1 text-xs text-neutral-500">
                  {other.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
