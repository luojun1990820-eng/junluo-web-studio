import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-neutral-200">
      <div className="container-main section-padding">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Text */}
          <div className="text-center lg:text-left">
            <h1 className="heading-1">
              Modern Websites for Local Businesses
            </h1>
            <p className="mt-6 text-lg text-neutral-600 lg:text-xl">
              We design fast, mobile-friendly websites for restaurants,
              salons, clinics and other local businesses.
            </p>
            <p className="mt-4 text-base text-neutral-500">
              Build a stronger online presence with a clean, professional
              website that helps customers understand your services and contact
              your business easily.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
              <Link href="/contact" className="btn-primary">
                Get a Free Demo
              </Link>
              <Link href="/portfolio" className="btn-secondary">
                View Demo Websites
              </Link>
            </div>
          </div>

          {/* Mockup showcase - 6 image mosaic */}
          <div className="relative">
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              <div className="col-span-2 overflow-hidden rounded-xl border border-neutral-200 shadow-lg">
                <Image
                  src="/images/restaurant.jpg"
                  alt="Restaurant website preview"
                  width={600}
                  height={400}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-xl border border-neutral-200 shadow-lg">
                <Image
                  src="/images/hair-salon.jpg"
                  alt="Hair salon website preview"
                  width={300}
                  height={400}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-xl border border-neutral-200 shadow-lg">
                <Image
                  src="/images/dental-clinic.jpg"
                  alt="Dental clinic website preview"
                  width={300}
                  height={300}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-xl border border-neutral-200 shadow-lg">
                <Image
                  src="/images/cleaning-service.jpg"
                  alt="Cleaning service website preview"
                  width={300}
                  height={300}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-xl border border-neutral-200 shadow-lg">
                <Image
                  src="/images/pet-grooming.jpg"
                  alt="Pet grooming website preview"
                  width={300}
                  height={300}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
