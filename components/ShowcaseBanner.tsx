const showcaseImages = [
  {
    src: "/images/restaurant.jpg",
    label: "Restaurant",
  },
  {
    src: "/images/hair-salon.jpg",
    label: "Hair Salon",
  },
  {
    src: "/images/dental-clinic.jpg",
    label: "Dental Clinic",
  },
  {
    src: "/images/cleaning-service.jpg",
    label: "Cleaning Service",
  },
  {
    src: "/images/pet-grooming.jpg",
    label: "Pet Grooming",
  },
  {
    src: "/images/auto-repair.jpg",
    label: "Auto Repair",
  },
  {
    src: "/images/fitness.jpg",
    label: "Fitness Studio",
  },
  {
    src: "/images/professional-services.jpg",
    label: "Professional Services",
  },
];

export default function ShowcaseBanner() {
  return (
    <section className="border-b border-neutral-200 bg-white py-8">
      <div className="container-main">
        <p className="mb-6 text-center text-sm font-medium text-neutral-500">
          Websites for every type of local business
        </p>
        <div className="flex gap-4 overflow-x-auto pb-2 sm:justify-center sm:overflow-visible">
          {showcaseImages.map((item) => (
            <div
              key={item.label}
              className="group flex flex-col items-center gap-2"
            >
              <div className="h-20 w-20 overflow-hidden rounded-xl border border-neutral-200 transition-shadow group-hover:shadow-md sm:h-24 sm:w-24">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.src}
                  alt={item.label}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <span className="text-xs font-medium text-neutral-600">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
