import Link from "next/link";
import { demoProjects } from "@/lib/data";

export default function PortfolioPreview() {
  const previewDemos = demoProjects.slice(0, 3);

  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-main">
        <div className="text-center">
          <h2 className="heading-2">Website Demo Projects</h2>
          <p className="mt-4 text-lg text-neutral-600">
            Explore demo websites built for different local business types.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {previewDemos.map((demo) => (
            <div
              key={demo.title}
              className="overflow-hidden rounded-xl border border-neutral-200 bg-white"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                {/* Desktop Mockup */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={demo.image}
                  alt={`${demo.title} - desktop preview`}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                {/* Mobile Mockup overlay */}
                <div className="absolute bottom-0 right-0 h-[60%] w-[28%] overflow-hidden rounded-t-xl border-l-2 border-t-2 border-white/60 shadow-lg">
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
                <div className="mb-2 flex items-center gap-2">
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">
                    Demo Project
                  </span>
                  <span className="text-xs text-neutral-500">
                    {demo.industry}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-neutral-900">
                  {demo.title}
                </h3>
                <p className="mt-2 text-sm text-neutral-600 line-clamp-3">
                  {demo.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {demo.features.slice(0, 3).map((feature) => (
                    <span
                      key={feature}
                      className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-700"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/portfolio" className="btn-secondary">
            View All Demo Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
