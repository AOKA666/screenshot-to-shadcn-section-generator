export const sectionTypes = [
  {
    id: 'hero',
    title: 'Hero',
    summary: 'Strong headline, subcopy, CTA pair, and visual support.'
  },
  {
    id: 'pricing',
    title: 'Pricing',
    summary: 'Tier cards, feature bullets, and highlighted plan.'
  },
  {
    id: 'faq',
    title: 'FAQ',
    summary: 'Accordion structure with grouped objections and answers.'
  },
  {
    id: 'testimonials',
    title: 'Testimonials',
    summary: 'Customer quotes, social proof, logos, and trust framing.'
  },
  {
    id: 'cta',
    title: 'CTA',
    summary: 'Single conversion-focused block with one dominant action.'
  }
] as const;

export const stackOptions = [
  {
    id: 'shadcn-tailwind-nextjs',
    title: 'shadcn/ui + Tailwind + Next.js',
    summary: 'Copy-ready React section code for App Router projects.'
  }
] as const;

export const generationSamples = {
  hero: {
    componentName: 'HeroSection',
    explanation: [
      'Two-column hero with left-aligned content and right visual anchor.',
      'Uses a clear hierarchy: eyebrow, headline, support copy, CTA row, trust strip.',
      'Button styles and spacing are shadcn-compatible and easy to theme.'
    ],
    followupPrompt:
      'Refine this hero to feel more premium B2B SaaS: tighten spacing, strengthen CTA contrast, preserve clean Tailwind structure, stay shadcn-friendly, and improve mobile rhythm.',
    code: `import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="py-24">
      <div className="container mx-auto grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="space-y-6">
          <span className="inline-flex rounded-full border px-3 py-1 text-sm text-muted-foreground">
            Screenshot to shadcn in one step
          </span>
          <div className="space-y-4">
            <h1 className="max-w-xl text-5xl font-semibold tracking-tight">
              Turn landing page screenshots into clean shadcn sections
            </h1>
            <p className="max-w-lg text-lg text-muted-foreground">
              Upload a screenshot, pick a section type, and get copy-ready Tailwind + Next.js code you can keep editing.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button>Generate Section</Button>
            <Button variant="outline">See Example Output</Button>
          </div>
        </div>
        <div className="rounded-3xl border bg-card p-6 shadow-sm">
          {/* screenshot / mockup area */}
        </div>
      </div>
    </section>
  );
}`
  },
  pricing: {
    componentName: 'PricingSection',
    explanation: [
      'Three-card pricing layout with middle plan emphasis.',
      'Feature bullets are separated from plan headers for easy editing.',
      'Good fit for shadcn Card + Button composition.'
    ],
    followupPrompt:
      'Refine this pricing section to feel cleaner and more conversion-oriented: improve card contrast, tighten typography, and make the middle plan stand out without looking noisy.',
    code: `export function PricingSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto space-y-10">
        <div className="max-w-2xl space-y-3">
          <h2 className="text-4xl font-semibold tracking-tight">Simple pricing for screenshot-to-code workflows</h2>
          <p className="text-muted-foreground">Generate a single section fast, then upgrade when you need more volume.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {/* pricing cards */}
        </div>
      </div>
    </section>
  );
}`
  },
  faq: {
    componentName: 'FaqSection',
    explanation: [
      'Accordion-based FAQ with concise, engineering-style answers.',
      'Built to slot into shadcn Accordion with minimal cleanup.',
      'Structured for SEO and objection handling.'
    ],
    followupPrompt:
      'Refine this FAQ section so it feels more premium and more concise while keeping answers practical and developer-oriented.',
    code: `export function FaqSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="text-4xl font-semibold tracking-tight">Questions people ask before they trust the output</h2>
        </div>
        <div>{/* shadcn Accordion items */}</div>
      </div>
    </section>
  );
}`
  },
  testimonials: {
    componentName: 'TestimonialsSection',
    explanation: [
      'Testimonial grid with quote cards and lightweight trust copy.',
      'Designed for SaaS/social-proof sections rather than generic reviews.',
      'Easy to extend with avatars, company marks, or stats.'
    ],
    followupPrompt:
      'Make this testimonials section feel more premium SaaS: improve spacing rhythm, quote hierarchy, and credibility cues without overdesigning it.',
    code: `export function TestimonialsSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto space-y-10">
        <div className="max-w-2xl space-y-3">
          <h2 className="text-4xl font-semibold tracking-tight">Built for people who can ship, not people who want inspiration quotes</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{/* testimonial cards */}</div>
      </div>
    </section>
  );
}`
  },
  cta: {
    componentName: 'CtaSection',
    explanation: [
      'Compact high-contrast CTA block optimized for the bottom of a landing page.',
      'One dominant action, one supporting action, no extra noise.',
      'Works well as a reusable shadcn section partial.'
    ],
    followupPrompt:
      'Refine this CTA section to feel more premium and more urgent while keeping the layout clean, minimal, and compatible with Tailwind + shadcn/ui.',
    code: `export function CtaSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto">
        <div className="rounded-3xl border bg-card px-8 py-10 shadow-sm lg:flex lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-4xl font-semibold tracking-tight">Generate a cleaner section before your next Cursor prompt spiral</h2>
            <p className="text-muted-foreground">Upload one screenshot, choose one section type, get one reusable output.</p>
          </div>
        </div>
      </div>
    </section>
  );
}`
  }
} as const;
