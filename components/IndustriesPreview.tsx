import Link from "next/link";
import { industries } from "@/lib/data";

export default function IndustriesPreview() {
  const previewIndustries = industries.slice(0, 6);

  return (
    <section className="section-padding">
      <div className="container-main">
        <div className="text-center">
          <h2 className="heading-2">Websites for Different Local Businesses</h2>
          <p className="mt-4 text-lg text-neutral-600">
            We build websites for a wide range of local business types.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {previewIndustries.map((industry) => (
            <Link
              key={industry.slug}
              href={`/industries/${industry.slug}`}
              className="group overflow-hidden rounded-xl border border-neutral-200 transition-shadow hover:shadow-md"
            >
              {/* Main image */}
              <div className="relative aspect-[16/9] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={industry.image}
                  alt={industry.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Gallery thumbnails overlay */}
                <div className="absolute bottom-2 right-2 flex gap-1.5">
                  {industry.gallery.slice(0, 2).map((img, idx) => (
                    <div
                      key={idx}
                      className="h-10 w-10 overflow-hidden rounded-md border-2 border-white/80 shadow-md sm:h-12 sm:w-12"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img}
                        alt={`${industry.name} gallery ${idx + 1}`}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-neutral-900">
                  {industry.name}
                </h3>
                <p className="mt-2 text-sm text-neutral-600">
                  {industry.shortDescription}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-600">
                  Learn more
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/industries" className="btn-secondary">
            View All Industries
          </Link>
        </div>
      </div>
    </section>
  );
}
