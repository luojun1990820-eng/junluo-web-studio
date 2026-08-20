import type { Metadata } from "next";
import Link from "next/link";
import { demoProjects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Website Demo Projects",
  description:
    "Demo website projects for restaurants, hair salons, dental clinics, cleaning companies, pet grooming businesses and auto repair shops. All projects are clearly marked as demo projects.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="container-main section-padding">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="heading-1">Website Demo Projects</h1>
            <p className="mt-6 text-lg text-neutral-600">
              Explore demo websites built for different local business types.
              All projects shown below are demo projects created to
              demonstrate our design and development capabilities.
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
            {demoProjects.map((demo) => (
              <div
                key={demo.title}
                className="overflow-hidden rounded-xl border border-neutral-200 bg-white"
              >
                {/* Desktop + Mobile Mockup */}
                <div className="relative aspect-[16/9] overflow-hidden border-b border-neutral-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={demo.image}
                    alt={`${demo.title} - desktop preview`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  {/* Mobile Mockup overlay */}
                  <div className="absolute bottom-0 right-0 h-[65%] w-[30%] overflow-hidden rounded-t-xl border-l-2 border-t-2 border-white/70 shadow-2xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={demo.mobileImage}
                      alt={`${demo.title} - mobile preview`}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className="p-6">
                  <div className="mb-3 flex items-center gap-2">
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">
                      Demo Project
                    </span>
                    <span className="text-xs text-neutral-500">
                      {demo.industry}
                    </span>
                  </div>
                  <h2 className="text-lg font-semibold text-neutral-900">
                    {demo.title}
                  </h2>
                  <p className="mt-2 text-sm text-neutral-600">
                    {demo.description}
                  </p>

                  {/* Features */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {demo.features.map((feature) => (
                      <span
                        key={feature}
                        className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-700"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* View Demo button */}
                  <button
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-sm font-semibold text-neutral-900 transition-colors hover:bg-neutral-50"
                    disabled
                  >
                    View Demo
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Note */}
          <div className="mt-12 rounded-xl border border-neutral-200 bg-neutral-50 p-6">
            <p className="text-sm text-neutral-600">
              <strong className="text-neutral-900">Note:</strong> All projects
              shown above are demo projects. They are created to demonstrate
              our design and development capabilities for different local
              business types. They are not client projects. No real customer
              reviews, testimonials or client information are displayed.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-neutral-50">
        <div className="container-main text-center">
          <h2 className="heading-2">Want a Website Like These?</h2>
          <p className="mt-4 text-lg text-neutral-600">
            Get a free demo tailored to your business.
          </p>
          <div className="mt-8">
            <Link href="/contact" className="btn-primary">
              Get a Free Demo
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
