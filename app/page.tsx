'use client';

import { useMemo, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { generationSamples, sectionTypes, stackOptions } from '@/lib/data';

type SectionType = keyof typeof generationSamples;

export default function HomePage() {
  const [sectionType, setSectionType] = useState<SectionType>('hero');
  const [stack] = useState('shadcn-tailwind-nextjs');
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasResult, setHasResult] = useState(false);
  const [copyState, setCopyState] = useState<'idle' | 'copied'>('idle');
  const resultRef = useRef<HTMLDivElement | null>(null);
  const [fileName, setFileName] = useState('sample-landing-screenshot.png');

  const result = useMemo(() => generationSamples[sectionType], [sectionType]);

  const runGeneration = async () => {
    setIsGenerating(true);
    setHasResult(false);
    await new Promise((resolve) => setTimeout(resolve, 1400));
    setIsGenerating(false);
    setHasResult(true);
    setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  };

  const copyCode = async () => {
    await navigator.clipboard.writeText(result.code);
    setCopyState('copied');
    setTimeout(() => setCopyState('idle'), 1500);
  };

  return (
    <main>
      <section className="container" style={{ paddingTop: 28, paddingBottom: 32 }}>
        <Card className="grid" style={{ padding: 28 }}>
          <div className="grid" style={{ gridTemplateColumns: '1.1fr .9fr', gap: 24 }}>
            <div className="hero-copy">
              <span className="badge">Built for indie hackers, AI coders, and Next.js teams</span>
              <div style={{ marginTop: 18 }} className="kicker">Screenshot → Section → Copy-ready code</div>
              <h1 className="section-title" style={{ marginTop: 14 }}>
                Turn landing page screenshots into clean shadcn/ui sections
              </h1>
              <p className="subtle" style={{ marginTop: 18, fontSize: 18 }}>
                Upload a screenshot, choose a section type, and generate copy-ready Tailwind + Next.js code built for shadcn/ui workflows. One section, not one bloated AI page dump.
              </p>
              <div className="cta-row">
                <a href="#generator" className="btn btn-primary">Generate a Section</a>
                <a href="#result" className="btn btn-secondary">See Example Output</a>
              </div>
              <div className="metrics">
                <div className="metric"><strong>1 section</strong><span className="subtle">per generation, focused and controllable</span></div>
                <div className="metric"><strong>Copy-ready</strong><span className="subtle">Tailwind + Next.js component output</span></div>
                <div className="metric"><strong>Prompt-ready</strong><span className="subtle">Includes follow-up prompt for Cursor / Claude</span></div>
              </div>
            </div>
            <Card className="hero-visual">
              <div className="screen">
                <div className="window-bar"><span className="dot"></span><span className="dot"></span><span className="dot"></span></div>
                <div className="preview-grid">
                  <div className="preview-block">
                    <div className="badge">Screenshot Reference</div>
                    <div style={{ marginTop: 16, height: 250, borderRadius: 20, background: 'linear-gradient(180deg, rgba(124,58,237,.3), rgba(34,211,238,.08))', border: '1px solid rgba(255,255,255,.08)', padding: 18 }}>
                      <div style={{ width: '58%', height: 14, background: 'rgba(255,255,255,.9)', borderRadius: 999 }}></div>
                      <div style={{ width: '84%', height: 54, background: 'rgba(255,255,255,.08)', borderRadius: 18, marginTop: 18 }}></div>
                      <div style={{ width: '76%', height: 12, background: 'rgba(255,255,255,.12)', borderRadius: 999, marginTop: 16 }}></div>
                      <div style={{ width: '68%', height: 12, background: 'rgba(255,255,255,.09)', borderRadius: 999, marginTop: 10 }}></div>
                      <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                        <div style={{ width: 132, height: 38, borderRadius: 14, background: 'linear-gradient(135deg, #7c3aed, #22d3ee)' }}></div>
                        <div style={{ width: 120, height: 38, borderRadius: 14, background: 'rgba(255,255,255,.06)' }}></div>
                      </div>
                    </div>
                  </div>
                  <div className="preview-code">{`export function HeroSection() {\n  return (\n    <section className="py-24">\n      <div className="container mx-auto grid gap-12 lg:grid-cols-2">\n        ...\n      </div>\n    </section>\n  )\n}`}</div>
                </div>
              </div>
            </Card>
          </div>
        </Card>
      </section>

      <section id="generator" className="container" style={{ paddingBottom: 24 }}>
        <Card className="tool-shell">
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 18, flexWrap: 'wrap', alignItems: 'end' }}>
            <div>
              <div className="kicker">Tool</div>
              <h2 style={{ margin: '10px 0 0', fontSize: 36, lineHeight: 1.1 }}>Generate one usable section, not an entire messy page</h2>
              <p className="subtle" style={{ maxWidth: 700 }}>This MVP is intentionally narrow: upload one screenshot, choose one section type, and get a cleaner starting point for Cursor, Claude Code, or your own Next.js repo.</p>
            </div>
            <div className="badge">Output stack: shadcn/ui + Tailwind + Next.js</div>
          </div>

          <div className="tool-results">
            <div className="panel">
              <label className="label">Screenshot Upload</label>
              <label className="dropzone">
                <strong>Drag a screenshot here, or click to replace</strong>
                <span className="subtle">PNG / JPG / WEBP, up to 10MB. Current file: {fileName}</span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  style={{ display: 'none' }}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) setFileName(file.name);
                  }}
                />
              </label>

              <div style={{ marginTop: 18 }} className="form-grid">
                <div>
                  <label className="label">Section Type</label>
                  <div className="grid">
                    {sectionTypes.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSectionType(item.id as SectionType)}
                        className="panel"
                        style={{
                          textAlign: 'left',
                          cursor: 'pointer',
                          borderColor: sectionType === item.id ? 'rgba(124,58,237,.7)' : 'rgba(255,255,255,.08)',
                          background: sectionType === item.id ? 'rgba(124,58,237,.12)' : 'rgba(255,255,255,.03)'
                        }}
                      >
                        <div style={{ fontWeight: 700 }}>{item.title}</div>
                        <div className="subtle" style={{ fontSize: 14 }}>{item.summary}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="label">Output Stack</label>
                  {stackOptions.map((item) => (
                    <div key={item.id} className="panel" style={{ borderColor: 'rgba(52,211,153,.35)', background: 'rgba(52,211,153,.06)' }}>
                      <div style={{ fontWeight: 700 }}>{item.title}</div>
                      <div className="subtle" style={{ fontSize: 14 }}>{item.summary}</div>
                      <div className="note" style={{ marginTop: 14 }}>Default for MVP. Designed for clean reuse inside Next.js projects.</div>
                    </div>
                  ))}

                  <div className="copy-row" style={{ marginTop: 18 }}>
                    <Button onClick={runGeneration} disabled={isGenerating}>{isGenerating ? 'Generating…' : 'Generate Section Code'}</Button>
                    <Button variant="secondary" onClick={() => setHasResult(false)}>Reset Result</Button>
                  </div>
                </div>
              </div>
            </div>

            <div id="result" ref={resultRef} className="panel">
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                <div>
                  <div className="kicker">Result</div>
                  <h3 style={{ margin: '10px 0 0', fontSize: 26 }}>{result.componentName}</h3>
                </div>
                <div className="badge">{stack}</div>
              </div>

              <div className="code" style={{ marginTop: 18 }}>{result.code}</div>

              <div className="copy-row">
                <Button onClick={copyCode}>{copyState === 'copied' ? 'Copied' : 'Copy Code'}</Button>
                <Button variant="secondary" onClick={runGeneration}>Regenerate</Button>
              </div>

              <div className="panel" style={{ marginTop: 18 }}>
                <div style={{ fontWeight: 700, marginBottom: 10 }}>Section Breakdown</div>
                <ul className="list">
                  {result.explanation.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="panel" style={{ marginTop: 18 }}>
                <div style={{ fontWeight: 700, marginBottom: 10 }}>Prompt for Cursor / Claude</div>
                <div className="subtle mono">{result.followupPrompt}</div>
              </div>

              <div className="panel" style={{ marginTop: 18 }}>
                <div style={{ fontWeight: 700, marginBottom: 12 }}>Next Step CTA</div>
                <div className="copy-row">
                  <Button>Buy More Generations</Button>
                  <Button variant="secondary">Download Component Pack</Button>
                  <Button variant="secondary">Leave Your Email</Button>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </section>

      <section className="container" style={{ paddingBottom: 24 }}>
        <div className="feature-grid">
          {[
            ['One section, not a full bloated page', 'You control the target shape, which keeps the output useful and easier to refine.'],
            ['Built for shadcn workflows', 'Generated code is intentionally structured like a developer would continue editing it.'],
            ['Cheaper than burning credits on full-page tools', 'You only generate the block you actually need instead of wrestling with a whole fake website.'],
            ['Better prompt seed for AI coding tools', 'Use the generated code and follow-up prompt as a stronger starting point for Cursor or Claude Code.']
          ].map(([title, body]) => (
            <div key={title} className="feature-card">
              <h3>{title}</h3>
              <p className="subtle">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container" style={{ paddingBottom: 24 }}>
        <Card style={{ padding: 28 }}>
          <div style={{ marginBottom: 22 }}>
            <div className="kicker">Example Use Cases</div>
            <h2 style={{ margin: '10px 0 0', fontSize: 34 }}>Where this tool is actually useful</h2>
          </div>
          <div className="use-grid">
            {[
              ['Turn a SaaS hero screenshot into a reusable HeroSection', 'Useful when you like the layout structure but want clean code instead of rebuilding the whole thing from scratch.'],
              ['Rebuild a pricing block in Tailwind without hand-coding from zero', 'Especially good when you only need one section for a marketing page refresh.'],
              ['Convert a FAQ design reference into a clean Accordion section', 'Gets you closer to shadcn-ready structure instead of a random HTML dump.'],
              ['Use generated code as a better prompt seed for coding agents', 'Instead of prompting from nothing, start from a visual reference plus a structured code output.']
            ].map(([title, body]) => (
              <div key={title} className="use-card">
                <h3>{title}</h3>
                <p className="subtle">{body}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="container" style={{ paddingBottom: 24 }}>
        <Card style={{ padding: 28 }}>
          <div style={{ marginBottom: 22 }}>
            <div className="kicker">FAQ</div>
            <h2 style={{ margin: '10px 0 0', fontSize: 34 }}>What users ask before they trust the output</h2>
          </div>
          <div className="faq-list">
            {[
              ['Does this generate full pages or only one section?', 'The MVP is intentionally scoped to single sections. It is designed to avoid messy whole-page output and keep the generated code more usable.'],
              ['Is the code production-ready?', 'It is best thought of as a high-quality starting point: cleaner than screenshot-to-HTML tools, still meant for developer review and refinement.'],
              ['How close is the output to the screenshot?', 'The goal is structure similarity and implementation usefulness, not pixel-perfect recreation.'],
              ['Does it work with shadcn/ui?', 'Yes. The product is specifically positioned around shadcn-compatible, Tailwind-based section output for Next.js workflows.'],
              ['Can I use the result inside a Next.js app?', 'Yes. The section output is designed to be copied into a Next.js codebase and iterated on further.'],
              ['What if I want a cleaner or more premium version?', 'The result includes a follow-up prompt you can feed into Cursor or Claude Code to refine spacing, typography, and brand tone.'],
              ['Can I regenerate from the same screenshot?', 'Yes. Regeneration is part of the core workflow, so users can get another variation without re-uploading the file.']
            ].map(([title, body]) => (
              <div key={title} className="faq-card">
                <h3>{title}</h3>
                <p className="subtle">{body}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="container" style={{ paddingBottom: 40 }}>
        <Card className="cta-banner">
          <div>
            <div className="kicker">Bottom CTA</div>
            <h2 style={{ margin: '10px 0 0', fontSize: 34 }}>Need more than one section?</h2>
            <p className="subtle" style={{ maxWidth: 620 }}>Download the component pack, buy more generations, or join the waitlist for more output formats and section variations.</p>
          </div>
          <div className="copy-row">
            <Button>Buy More Generations</Button>
            <Button variant="secondary">Download Component Pack</Button>
            <Button variant="secondary">Join the Waitlist</Button>
          </div>
        </Card>
      </section>
    </main>
  );
}
