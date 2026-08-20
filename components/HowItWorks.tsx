import { howItWorks } from "@/lib/data";

export default function HowItWorks() {
  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-main">
        <div className="text-center">
          <h2 className="heading-2">How It Works</h2>
          <p className="mt-4 text-lg text-neutral-600">
            A simple four-step process from start to launch.
          </p>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorks.map((step) => (
            <div key={step.number} className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
              <div className="aspect-[16/10] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={step.image}
                  alt={step.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
                  {step.number}
                </div>
                <h3 className="text-base font-semibold text-neutral-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-neutral-600">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
