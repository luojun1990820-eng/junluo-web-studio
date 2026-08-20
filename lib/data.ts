// Centralised site configuration and shared data

export const siteConfig = {
  name: "Junluo Web Studio",
  shortName: "LBWS",
  url: "https://localbusinesswebstudio.com",
  description:
    "Modern, mobile-friendly website design and development for restaurants, salons, clinics and other local businesses.",
  email: "luojun1990820@gmail.com",
  whatsapp: "https://wa.me/junluo8520",
  tagline: "Small Business Website Design & Development",
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

export type ServiceItem = {
  title: string;
  description: string;
  icon: string;
  image: string;
};

export const services: ServiceItem[] = [
  {
    title: "Website Design",
    description:
      "Modern and professional website design tailored to your business.",
    icon: "design",
    image: "/images/design.jpg",
  },
  {
    title: "Website Development",
    description:
      "Fast, responsive websites built with modern technology.",
    icon: "dev",
    image: "/images/development.jpg",
  },
  {
    title: "Website Redesign",
    description:
      "Upgrade an outdated website with a cleaner and more modern design.",
    icon: "redesign",
    image: "/images/redesign.jpg",
  },
  {
    title: "Mobile-Friendly Design",
    description:
      "Optimised for phones, tablets and desktop devices.",
    icon: "mobile",
    image: "/images/mobile.jpg",
  },
  {
    title: "Contact Integration",
    description: "Add phone, email, WhatsApp and enquiry forms.",
    icon: "contact",
    image: "/images/contact.jpg",
  },
  {
    title: "Google Maps Integration",
    description:
      "Help customers quickly find your business location.",
    icon: "map",
    image: "/images/maps.jpg",
  },
  {
    title: "Basic SEO Setup",
    description:
      "Create an SEO-friendly structure to help search engines understand your website.",
    icon: "seo",
    image: "/images/seo.jpg",
  },
  {
    title: "Website Deployment",
    description: "Prepare and publish your website online.",
    icon: "deploy",
    image: "/images/deploy.jpg",
  },
];

export type ValueProp = {
  title: string;
  description: string;
};

export const valueProps: ValueProp[] = [
  {
    title: "No Website",
    description:
      "Potential customers may struggle to find reliable information about your business online.",
  },
  {
    title: "Outdated Design",
    description:
      "An old website can make your business look less professional.",
  },
  {
    title: "Poor Mobile Experience",
    description:
      "Most customers search for local businesses using their phones.",
  },
  {
    title: "Hard to Contact",
    description:
      "Customers should be able to quickly find your phone number, location, services and contact options.",
  },
];

export type Step = {
  number: string;
  title: string;
  description: string;
  image: string;
};

export const howItWorks: Step[] = [
  {
    number: "01",
    title: "Tell Us About Your Business",
    description:
      "Send us your business name, services, existing website and basic information.",
    image: "/images/step-1.jpg",
  },
  {
    number: "02",
    title: "We Create a Demo",
    description:
      "We prepare a simple homepage concept based on your business.",
    image: "/images/step-2.jpg",
  },
  {
    number: "03",
    title: "Review & Feedback",
    description:
      "You review the design and tell us what you would like to change.",
    image: "/images/step-3.jpg",
  },
  {
    number: "04",
    title: "Launch Your Website",
    description:
      "After approval, we complete and publish your new website.",
    image: "/images/step-4.jpg",
  },
];

export type Plan = {
  name: string;
  price: string;
  popular?: boolean;
  description: string;
  features: string[];
  cta: string;
  ctaHref: string;
};

export const pricingPlans: Plan[] = [
  {
    name: "Starter",
    price: "From £399",
    description:
      "Small local businesses that need a simple online presence.",
    features: [
      "1-page website",
      "Mobile responsive",
      "Services section",
      "Contact details",
      "Google Maps",
      "Contact CTA",
    ],
    cta: "Get a Free Demo",
    ctaHref: "/contact",
  },
  {
    name: "Standard",
    price: "From £699",
    popular: true,
    description:
      "A complete multi-page website for growing local businesses.",
    features: [
      "Up to 5 pages",
      "Homepage",
      "Services",
      "About",
      "Contact",
      "Gallery",
      "Google Maps",
      "Contact integration",
      "Basic SEO setup",
    ],
    cta: "Get a Free Demo",
    ctaHref: "/contact",
  },
  {
    name: "Custom",
    price: "Custom Quote",
    description:
      "Custom-built websites for businesses with advanced requirements.",
    features: [
      "Custom page structure",
      "Multiple service pages",
      "Booking integration",
      "Multiple locations",
      "Advanced content requirements",
      "Website redesign",
    ],
    cta: "Request a Quote",
    ctaHref: "/contact",
  },
];

export type Industry = {
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  businessTypes: string[];
  features: string[];
  image: string;
  gallery: string[];
};

export const industries: Industry[] = [
  {
    name: "Restaurants & Cafés",
    slug: "restaurants",
    shortDescription:
      "Websites with menus, opening hours and reservation links.",
    description:
      "Showcase your menu, opening hours and location. Add reservation links and contact details so customers can easily reach you.",
    businessTypes: [
      "Restaurant",
      "Café",
      "Takeaway",
      "Chinese Restaurant",
      "Sushi Restaurant",
      "Bakery",
    ],
    features: ["Menu", "Opening Hours", "Google Maps", "Contact", "Reservation Link"],
    image: "/images/restaurant.jpg",
    gallery: [],
  },
  {
    name: "Hair & Beauty",
    slug: "hair-salons",
    shortDescription:
      "Stylish websites with service lists, pricing and booking links.",
    description:
      "Present your services, pricing and gallery. Add booking links and contact information to attract more clients.",
    businessTypes: [
      "Hair Salon",
      "Barber Shop",
      "Beauty Salon",
      "Nail Salon",
      "Spa",
    ],
    features: ["Services", "Pricing", "Gallery", "Booking Link", "Contact"],
    image: "/images/hair-salon.jpg",
    gallery: [],
  },
  {
    name: "Dental & Clinics",
    slug: "dental-clinics",
    shortDescription:
      "Professional, trustworthy websites with service and appointment pages.",
    description:
      "Create a clean and professional website that showcases your clinic's services and helps patients book appointments easily.",
    businessTypes: [
      "Dental Clinic",
      "Private Clinic",
      "Physiotherapy Clinic",
      "Optometry Clinic",
      "Wellness Clinic",
    ],
    features: ["Services", "Clinic Information", "Contact", "Appointment Link", "Location"],
    image: "/images/dental-clinic.jpg",
    gallery: [],
  },
  {
    name: "Home & Local Services",
    slug: "cleaning-services",
    shortDescription:
      "Service-area websites with quote forms and phone CTAs.",
    description:
      "Display your service areas, services and contact options. Add quote request forms to capture enquiries.",
    businessTypes: [
      "Cleaning Company",
      "Plumbing",
      "Electrician",
      "Handyman",
      "Landscaping",
      "Repair Services",
    ],
    features: ["Service Areas", "Services", "Quote Request", "Phone CTA", "Contact Form"],
    image: "/images/cleaning-service.jpg",
    gallery: [],
  },
  {
    name: "Automotive",
    slug: "auto-repair",
    shortDescription:
      "Professional websites with service lists and quote requests.",
    description:
      "Showcase your automotive services, location and opening hours. Add quote request forms and clear contact information.",
    businessTypes: ["Auto Repair", "Car Detailing", "Tyre Shop", "Car Wash"],
    features: ["Services", "Location", "Opening Hours", "Quote Request", "Contact"],
    image: "/images/auto-repair.jpg",
    gallery: [],
  },
  {
    name: "Pet Businesses",
    slug: "pet-businesses",
    shortDescription:
      "Friendly websites with galleries, services and booking links.",
    description:
      "Showcase your pet services with a gallery and booking links. Make it easy for pet owners to contact you.",
    businessTypes: [
      "Pet Grooming",
      "Pet Store",
      "Dog Walking",
      "Pet Boarding",
    ],
    features: ["Services", "Gallery", "Contact", "Booking Link"],
    image: "/images/pet-grooming.jpg",
    gallery: [],
  },
  {
    name: "Fitness",
    slug: "fitness",
    shortDescription:
      "Websites with class schedules, pricing and booking links.",
    description:
      "Present your fitness services, classes and pricing. Add booking links and contact information to help members reach you.",
    businessTypes: [
      "Gym",
      "Personal Trainer",
      "Yoga Studio",
      "Fitness Studio",
    ],
    features: ["Services", "Classes", "Pricing", "Contact", "Booking Link"],
    image: "/images/fitness.jpg",
    gallery: [],
  },
  {
    name: "Professional Services",
    slug: "professional-services",
    shortDescription:
      "Clean, professional websites for service-based businesses.",
    description:
      "Build a professional online presence for your professional service business. Showcase your services and make it easy for clients to contact you.",
    businessTypes: [
      "Accounting",
      "Consulting",
      "Real Estate",
      "Legal Services",
      "Small Agencies",
    ],
    features: ["Services", "About", "Contact", "Location"],
    image: "/images/professional-services.jpg",
    gallery: [],
  },
];

export type DemoProject = {
  title: string;
  industry: string;
  description: string;
  features: string[];
  image: string;
  mobileImage: string;
  href: string;
};

export const demoProjects: DemoProject[] = [
  {
    title: "Chinese Restaurant Website",
    industry: "Restaurant",
    description:
      "A warm, appetising website designed for a family-run Chinese restaurant. The homepage opens with a full-width photo of the dining room, followed by a clearly structured menu organised by course. Opening hours, a Google Maps embed and a one-tap 'Call to Book' button sit above the fold on mobile, so hungry customers can reserve a table in seconds. Reservation links and WeChat/WhatsApp contact options are built into every page.",
    features: [
      "Mobile Friendly",
      "Digital Menu",
      "Google Maps",
      "Call-to-Book Button",
      "Reservation Link",
      "Opening Hours",
    ],
    image: "/images/restaurant.jpg",
    mobileImage: "/images/restaurant.jpg",
    href: "#",
  },
  {
    title: "Modern Hair Salon Website",
    industry: "Hair & Beauty",
    description:
      "A stylish, image-led website for a city-centre salon. A full-screen gallery showcases real styling work, with a service menu and transparent price list presented side by side so clients know what to expect before they book. Integrated booking buttons connect directly to popular scheduling tools, and the design uses generous whitespace and soft tones to match the salon's in-store atmosphere.",
    features: [
      "Mobile Friendly",
      "Photo Gallery",
      "Online Booking",
      "Service & Price List",
      "Stylist Introductions",
      "Instagram Feed",
    ],
    image: "/images/hair-salon.jpg",
    mobileImage: "/images/hair-salon.jpg",
    href: "#",
  },
  {
    title: "Dental Clinic Website",
    industry: "Dental & Clinics",
    description:
      "A clean, professional website built around one goal: turning anxious visitors into booked appointments. Services are explained in plain, reassuring language across dedicated pages, and a prominent 'Request an Appointment' form appears on every screen. Clinic photos, dentist profiles and a location map with parking information help new patients feel confident before their first visit.",
    features: [
      "Mobile Friendly",
      "Service Pages",
      "Appointment Request Form",
      "Dentist Profiles",
      "Google Maps & Parking",
      "Patient FAQs",
    ],
    image: "/images/dental-clinic.jpg",
    mobileImage: "/images/dental-clinic.jpg",
    href: "#",
  },
  {
    title: "Cleaning Company Website",
    industry: "Local Services",
    description:
      "A trustworthy, no-nonsense website for a residential cleaning company. Clear service packages with straightforward pricing replace vague sales copy, and a quote request form captures property size and cleaning frequency in under a minute. A 'Service Areas' section lists every town covered, helping the site rank in local searches and instantly answering the first question every visitor asks.",
    features: [
      "Mobile Friendly",
      "Instant Quote Form",
      "Service Packages",
      "Service Areas List",
      "Phone CTA",
      "Before/After Gallery",
    ],
    image: "/images/cleaning-service.jpg",
    mobileImage: "/images/cleaning-service.jpg",
    href: "#",
  },
  {
    title: "Pet Grooming Website",
    industry: "Pet Business",
    description:
      "A friendly, playful website for a pet grooming studio. Service tiers are presented as simple cards — bath, trim, full groom — with sizes from small dogs to large breeds clearly priced. A photo gallery of freshly groomed pets does the selling, while an embedded booking calendar lets owners pick a slot that suits them. Warm colours and rounded shapes keep the whole site approachable.",
    features: [
      "Mobile Friendly",
      "Grooming Gallery",
      "Online Booking",
      "Size-Based Pricing",
      "Service Cards",
      "WhatsApp Chat",
    ],
    image: "/images/pet-grooming.jpg",
    mobileImage: "/images/pet-grooming.jpg",
    href: "#",
  },
  {
    title: "Auto Repair Website",
    industry: "Automotive",
    description:
      "A solid, professional website for an independent auto repair shop. Core services — servicing, tyres, brakes, diagnostics — each get their own clearly written section, with transparent pricing where available. A quick quote form lets drivers describe the problem and upload a photo, and the location map with opening hours makes it easy to find the workshop. Designed to load fast on older phones, because that's what's in the workshop waiting room.",
    features: [
      "Mobile Friendly",
      "Quick Quote Form",
      "Service Pages",
      "Photo Upload",
      "Google Maps",
      "Opening Hours",
    ],
    image: "/images/auto-repair.jpg",
    mobileImage: "/images/auto-repair.jpg",
    href: "#",
  },
];

export type FAQItem = {
  question: string;
  answer: string;
};

export const faqItems: FAQItem[] = [
  {
    question: "What types of businesses do you work with?",
    answer:
      "We work with restaurants, salons, clinics, local service businesses, pet businesses, fitness studios and other small businesses.",
  },
  {
    question: "How long does it take to build a website?",
    answer:
      "Most small business websites can be completed within approximately 5–10 working days, depending on the content and requirements.",
  },
  {
    question: "Can you redesign my existing website?",
    answer:
      "Yes. Existing websites can be redesigned and modernised.",
  },
  {
    question: "Will my website work on mobile phones?",
    answer:
      "Yes. All websites are designed to work across phones, tablets and desktop devices.",
  },
  {
    question: "Can you add WhatsApp, Google Maps and booking links?",
    answer:
      "Yes. Phone calls, email, WhatsApp, Google Maps and third-party booking links can be integrated.",
  },
  {
    question: "Do I need to provide photos and content?",
    answer:
      "You can provide your existing business information, logo, photos and service details. We can also help organise website content based on the information you provide.",
  },
  {
    question: "Do you provide hosting?",
    answer:
      "Hosting and domain options can be discussed based on the client's requirements.",
  },
  {
    question: "Can you help with SEO?",
    answer:
      "Basic technical SEO setup is included. More advanced SEO services can be discussed separately.",
  },
];
