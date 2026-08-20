import { valueProps } from "@/lib/data";

export default function ValueProps() {
  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-main">
        <h2 className="heading-2 text-center">
          Does Your Business Need a Better Website?
        </h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {valueProps.map((prop) => (
            <div
              key={prop.title}
              className="rounded-xl border border-neutral-200 bg-white p-6"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-neutral-900">
                <svg
                  className="h-6 w-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 18c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-neutral-900">
                {prop.title}
              </h3>
              <p className="mt-2 text-sm text-neutral-600">
                {prop.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
