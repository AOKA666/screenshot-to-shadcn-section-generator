'use client';

import { useMemo, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { generationSamples, sectionTypes, stackOptions } from '@/lib/data';

type SectionType = keyof typeof generationSamples;

const resultStats = [
  { label: 'Focused output', value: '1 section at a time' },
  { label: 'Built for', value: 'shadcn/ui + Next.js' },
  { label: 'Extra output', value: 'Follow-up prompt included' }
];

const reasons = [
  {
    title: 'Cleaner than generic screenshot-to-HTML tools',
    body: 'You get a section-shaped React starting point instead of a giant blob of HTML and random inline styles.'
  },
  {
    title: 'Better for AI coding workflows',
    body: 'Generate one stable section first, then push it further inside Cursor or Claude without starting from chaos.'
  },
  {
    title: 'Made for people who can code but hate designing',
    body: 'You do not need perfect taste. You just need a reference, a usable section, and code you can keep editing.'
  }
];

const useCases = [
  'Turn a SaaS hero screenshot into a reusable HeroSection',
  'Rebuild a pricing table in Tailwind faster',
  'Convert a FAQ screenshot into a clean accordion structure',
  'Generate a CTA block you can drop into a Next.js landing page'
];

const faqItems = [
  {
    title: 'Does this generate a full page or just one section?',
    body: 'Just one section. That is the point. Single-section output is cleaner, easier to reuse, and much easier to refine.'
  },
  {
    title: 'How close is the output to the screenshot?',
    body: 'The goal is structural similarity, not pixel-perfect cloning. This should feel like a smart starting point, not a brittle copy.'
  },
  {
    title: 'Can I use the result inside a Next.js app?',
    body: 'Yes. The output is designed to be copied into a Next.js codebase and edited like a normal frontend component.'
  },
  {
    title: 'Does it work with shadcn/ui?',
    body: 'Yes. The generated structure is meant to fit shadcn/ui and Tailwind workflows instead of fighting them.'
  }
];

export default function HomePage() {
  const [sectionType, setSectionType] = useState<SectionType>('hero');
  const [stack] = useState('shadcn-tailwind-nextjs');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copyState, setCopyState] = useState<'idle' | 'copied'>('idle');
  const [fileName, setFileName] = useState('saas-hero-reference.png');
  const resultRef = useRef<HTMLDivElement | null>(null);

  const result = useMemo(() => generationSamples[sectionType], [sectionType]);

  const webApplicationSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Screenshot to shadcn/ui Section Generator',
    url: 'https://screenshot-to-shadcn-section-genera.vercel.app/',
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Web',
    description:
      'Upload a landing page screenshot and convert it into clean shadcn/ui + Tailwind section code for Next.js workflows.'
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.title,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.body
      }
    }))
  };

  const runGeneration = async () => {
    setIsGenerating(true);
    await new Promise((resolve) => setTimeout(resolve, 1100));
    setIsGenerating(false);
    setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  };

  const copyCode = async () => {
    await navigator.clipboard.writeText(result.code);
    setCopyState('copied');
    setTimeout(() => setCopyState('idle'), 1500);
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webApplicationSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <main className="site-shell">
        <section className="container hero-section">
          <div className="hero-layout">
            <div className="hero-copy">
              <span className="eyebrow">Screenshot to shadcn/ui section code</span>
              <h1 className="hero-title">Turn landing page screenshots into clean, reusable shadcn sections</h1>
              <p className="hero-description">
                Upload a screenshot, pick a section type, and get a copy-ready Tailwind + Next.js component that is actually editable.
              </p>
              <div className="cta-row">
                <a href="#generator" className="btn btn-primary">Generate a Section</a>
                <a href="#result" className="btn btn-secondary">See Example Output</a>
              </div>
              <div className="hero-stats">
                {resultStats.map((item) => (
                  <div key={item.label} className="stat-card">
                    <div className="stat-label">{item.label}</div>
                    <div className="stat-value">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <Card className="hero-preview">
              <div className="preview-window">
                <div className="preview-bar">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <div className="preview-body">
                  <div className="preview-shot">
                    <div className="mini-badge">Screenshot reference</div>
                    <div className="wireframe-shot">
                      <div className="line w-28"></div>
                      <div className="line w-72 tall"></div>
                      <div className="line w-64 soft"></div>
                      <div className="line w-48 soft"></div>
                      <div className="preview-actions">
                        <div className="action primary"></div>
                        <div className="action secondary"></div>
                      </div>
                    </div>
                  </div>
                  <div className="preview-code-block">
                    <div className="mini-badge">Generated output</div>
                    <pre>{`export function HeroSection() {
  return (
    <section className="py-24">
      <div className="grid gap-12 lg:grid-cols-2">
        ...
      </div>
    </section>
  )
}`}</pre>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </section>

        <section className="container trust-strip">
          <div className="trust-card">
            <span>Made for indie hackers</span>
            <span>Built for Next.js + Tailwind</span>
            <span>Designed for Cursor / Claude workflows</span>
          </div>
        </section>

        <section id="generator" className="container section-spacing">
          <Card className="generator-card">
            <div className="section-heading">
              <div>
                <span className="eyebrow">Generator</span>
                <h2>Generate one usable section instead of one bloated page dump</h2>
              </div>
              <div className="stack-pill">Default stack: shadcn/ui + Tailwind + Next.js</div>
            </div>

            <div className="generator-grid">
              <div className="input-column">
                <div className="field-block">
                  <label className="field-label">Screenshot upload</label>
                  <label className="upload-box">
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setFileName(file.name);
                      }}
                    />
                    <strong>Drop a landing page screenshot here</strong>
                    <span>PNG, JPG, WEBP · up to 10MB</span>
                    <em>Current file: {fileName}</em>
                  </label>
                </div>

                <div className="field-block">
                  <label className="field-label">Section type</label>
                  <div className="option-grid">
                    {sectionTypes.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className={`option-card ${sectionType === item.id ? 'active' : ''}`}
                        onClick={() => setSectionType(item.id as SectionType)}
                      >
                        <span>{item.title}</span>
                        <small>{item.summary}</small>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="field-block">
                  <label className="field-label">Output stack</label>
                  {stackOptions.map((item) => (
                    <div key={item.id} className="stack-card">
                      <strong>{item.title}</strong>
                      <span>{item.summary}</span>
                    </div>
                  ))}
                </div>

                <div className="action-row">
                  <Button onClick={runGeneration} disabled={isGenerating}>
                    {isGenerating ? 'Generating…' : 'Generate Section Code'}
                  </Button>
                  <Button variant="secondary" onClick={() => setFileName('saas-hero-reference.png')}>
                    Reset Upload
                  </Button>
                </div>
              </div>

              <div id="result" ref={resultRef} className="result-column">
                <div className="result-header">
                  <div>
                    <span className="eyebrow">Result</span>
                    <h3>{result.componentName}</h3>
                  </div>
                  <div className="stack-pill">{stack}</div>
                </div>

                <div className="code-panel">
                  <pre>{result.code}</pre>
                </div>

                <div className="action-row compact">
                  <Button onClick={copyCode}>{copyState === 'copied' ? 'Copied' : 'Copy Code'}</Button>
                  <Button variant="secondary" onClick={runGeneration}>Regenerate</Button>
                </div>

                <div className="info-card">
                  <strong>Section breakdown</strong>
                  <ul>
                    {result.explanation.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="info-card">
                  <strong>Prompt for Cursor / Claude</strong>
                  <p>{result.followupPrompt}</p>
                </div>

                <div className="conversion-card">
                  <div>
                    <strong>Want more than one section?</strong>
                    <p>Download the component pack, leave your email, or buy more generations.</p>
                  </div>
                  <div className="action-row compact">
                    <a href="#" className="btn btn-primary">Buy More Generations</a>
                    <a href="#" className="btn btn-secondary">Download Pack</a>
                    <a href="#" className="btn btn-secondary">Leave Email</a>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </section>

        <section className="container section-spacing">
          <div className="section-heading single">
            <div>
              <span className="eyebrow">Why this works</span>
              <h2>Narrower beats noisier</h2>
              <p>
                Full-page AI builders try to do everything. This tool does one thing well: turn a screenshot into a section you can actually keep using.
              </p>
            </div>
          </div>
          <div className="reason-grid">
            {reasons.map((item) => (
              <Card key={item.title} className="reason-card">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </Card>
            ))}
          </div>
        </section>

        <section className="container section-spacing">
          <Card className="examples-card">
            <div className="section-heading single">
              <div>
                <span className="eyebrow">Use cases</span>
                <h2>What people will actually use this for</h2>
              </div>
            </div>
            <div className="use-case-grid">
              {useCases.map((item) => (
                <div key={item} className="use-case-item">
                  <div className="bullet"></div>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </Card>
        </section>

        <section id="faq" className="container section-spacing section-last">
          <div className="section-heading single">
            <div>
              <span className="eyebrow">FAQ</span>
              <h2>The objections people have before they trust the output</h2>
            </div>
          </div>
          <div className="faq-grid">
            {faqItems.map((item) => (
              <Card key={item.title} className="faq-item">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
