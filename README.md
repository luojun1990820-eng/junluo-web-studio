# Junluo Web Studio

A professional website for showcasing website design and development services for local businesses.

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Responsive design (mobile + desktop)
- SEO optimized with structured data

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run development server

```bash
npm run dev
```

Visit http://localhost:3000

### 3. Build for production

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push your code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "New Project" and import your repository
4. Vercel will auto-detect Next.js settings
5. Click "Deploy"
6. Your website will be live on a `.vercel.app` domain
7. You can add a custom domain in Vercel project settings

## Project Structure

```
app/
  layout.tsx          # Root layout with SEO metadata & structured data
  page.tsx            # Home page
  globals.css         # Global styles + Tailwind
  sitemap.ts          # Auto-generated sitemap.xml
  robots.ts           # robots.txt
  icon.tsx            # Dynamic favicon
  not-found.tsx       # 404 page
  services/page.tsx
  industries/
    page.tsx           # Industries overview
    [slug]/page.tsx    # Industry detail template (8 industries)
  portfolio/page.tsx   # Demo projects (all marked as Demo Project)
  pricing/page.tsx
  faq/page.tsx
  about/page.tsx
  contact/page.tsx
  privacy/page.tsx
  terms/page.tsx

components/
  Header.tsx           # Sticky nav with mobile menu
  Footer.tsx
  Hero.tsx
  ValueProps.tsx
  ServicesPreview.tsx
  IndustriesPreview.tsx
  PortfolioPreview.tsx
  HowItWorks.tsx
  PricingPreview.tsx
  RedesignSection.tsx
  FAQSection.tsx       # Interactive accordion
  CTASection.tsx

lib/
  data.ts              # All site content & configuration
```

## What You Need to Customize

Edit `lib/data.ts` to update:

1. **`siteConfig.email`** — Change to your real email address
2. **`siteConfig.whatsapp`** — Add your WhatsApp number (if available)
3. **`siteConfig.url`** — Change to your actual domain after deployment

Edit `app/layout.tsx` if you need to change:
- SEO title and description
- Structured data (JSON-LD)

## Pages Overview

| Page | Route | Purpose |
|------|-------|---------|
| Home | `/` | Hero, services, industries, portfolio, pricing, FAQ |
| Services | `/services` | 8 service offerings |
| Industries | `/industries` | 8 industry categories |
| Industry Detail | `/industries/[slug]` | Per-industry page (8 pages) |
| Portfolio | `/portfolio` | 6 demo projects (all marked Demo Project) |
| Pricing | `/pricing` | 3 pricing plans |
| FAQ | `/faq` | 8 questions with FAQ schema |
| About | `/about` | Company information (no fake data) |
| Contact | `/contact` | Enquiry form + contact info |
| Privacy Policy | `/privacy` | Full privacy policy |
| Terms of Service | `/terms` | Full terms of service |

## Important Notes

- All portfolio items are clearly marked as **Demo Project**
- No fake client testimonials, reviews, or client counts
- No fake office addresses or company registration info
- No online payment functionality
- Contact form uses `mailto:` — no backend required

## PayPal Review Checklist

Before submitting to PayPal, verify:

- [ ] Website is publicly accessible (deploy to Vercel)
- [ ] Replace placeholder email with your real email
- [ ] All pages load without errors
- [ ] Contact form works (sends email via mailto)
- [ ] Privacy Policy is complete
- [ ] Terms of Service is complete
- [ ] Pricing page is visible
- [ ] About page is complete
- [ ] No "Lorem Ipsum" placeholder text
- [ ] No fake testimonials or client numbers
- [ ] No fake office addresses
- [ ] All buttons and links work
- [ ] Mobile layout is clean
