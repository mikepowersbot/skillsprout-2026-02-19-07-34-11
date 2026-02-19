"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function BrandGuidelinesPage() {
  const projectName = "SkillSprout";
  const tagline = "Grow Skills, Grow Income: AI for Freelancers";
  const description = "SkillSprout is a micro-SaaS for freelancers and gig workers that uses AI to analyze industry trends and suggest personalized skill upgrades. It helps you stay ahead of market changes, future-proof your career, and command higher rates. With real-time insights, you can make informed decisions about your professional development.";
  const colorSchemeName = "Slate";
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  const colors = [
    { name: "Primary", variable: "--primary", class: "bg-primary", textClass: "text-primary" },
    { name: "Primary Foreground", variable: "--primary-foreground", class: "bg-primary-foreground", textClass: "text-primary-foreground" },
    { name: "Secondary", variable: "--secondary", class: "bg-secondary", textClass: "text-secondary" },
    { name: "Accent", variable: "--accent", class: "bg-accent", textClass: "text-accent" },
    { name: "Muted", variable: "--muted", class: "bg-muted", textClass: "text-muted" },
    { name: "Muted Foreground", variable: "--muted-foreground", class: "bg-muted-foreground", textClass: "text-muted-foreground" },
    { name: "Background", variable: "--background", class: "bg-background border", textClass: "" },
    { name: "Foreground", variable: "--foreground", class: "bg-foreground", textClass: "text-foreground" },
    { name: "Card", variable: "--card", class: "bg-card border", textClass: "" },
    { name: "Border", variable: "--border", class: "bg-border", textClass: "" },
    { name: "Destructive", variable: "--destructive", class: "bg-destructive", textClass: "text-destructive" },
    { name: "Ring", variable: "--ring", class: "bg-ring", textClass: "" },
  ];

  const typography = [
    { name: "Display", size: "text-6xl", weight: "font-bold", tracking: "tracking-tight", sample: projectName },
    { name: "H1", size: "text-5xl", weight: "font-bold", tracking: "tracking-tight", sample: "Page Title" },
    { name: "H2", size: "text-4xl", weight: "font-bold", tracking: "tracking-tight", sample: "Section Heading" },
    { name: "H3", size: "text-3xl", weight: "font-semibold", tracking: "", sample: "Subsection" },
    { name: "H4", size: "text-2xl", weight: "font-semibold", tracking: "", sample: "Card Title" },
    { name: "H5", size: "text-xl", weight: "font-semibold", tracking: "", sample: "Small Heading" },
    { name: "Body Large", size: "text-lg", weight: "font-normal", tracking: "", sample: "Important body text for emphasis." },
    { name: "Body", size: "text-base", weight: "font-normal", tracking: "", sample: "Regular paragraph text for general content." },
    { name: "Body Small", size: "text-sm", weight: "font-normal", tracking: "", sample: "Secondary information and metadata." },
    { name: "Caption", size: "text-xs", weight: "font-medium", tracking: "tracking-wide uppercase", sample: "Label text" },
  ];

  const spacing = [
    { name: "xs", value: "0.25rem", pixels: "4px", class: "p-1" },
    { name: "sm", value: "0.5rem", pixels: "8px", class: "p-2" },
    { name: "md", value: "1rem", pixels: "16px", class: "p-4" },
    { name: "lg", value: "1.5rem", pixels: "24px", class: "p-6" },
    { name: "xl", value: "2rem", pixels: "32px", class: "p-8" },
    { name: "2xl", value: "3rem", pixels: "48px", class: "p-12" },
  ];

  const radii = [
    { name: "None", class: "rounded-none", value: "0" },
    { name: "Small", class: "rounded-sm", value: "0.125rem" },
    { name: "Default", class: "rounded-md", value: "0.375rem" },
    { name: "Large", class: "rounded-lg", value: "0.5rem" },
    { name: "XL", class: "rounded-xl", value: "0.75rem" },
    { name: "2XL", class: "rounded-2xl", value: "1rem" },
    { name: "Full", class: "rounded-full", value: "9999px" },
  ];

  return (
    <div className="space-y-12">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold">Brand Guidelines</h1>
        <p className="text-muted-foreground mt-1">
          Design system and visual identity for {projectName}.
        </p>
      </div>

      {/* Logo & Identity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span>✨</span> Logo & Identity
          </CardTitle>
          <CardDescription>Primary brand marks and usage guidelines</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Light version */}
            <div className="rounded-2xl border-2 bg-white p-12 flex flex-col items-center justify-center min-h-[200px]">
              <h2 className="text-5xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                {projectName}
              </h2>
              <p className="mt-3 text-muted-foreground text-center max-w-xs">{tagline}</p>
            </div>
            {/* Dark version */}
            <div className="rounded-2xl border-2 bg-foreground p-12 flex flex-col items-center justify-center min-h-[200px]">
              <h2 className="text-5xl font-bold text-background">
                {projectName}
              </h2>
              <p className="mt-3 text-background/70 text-center max-w-xs">{tagline}</p>
            </div>
          </div>
          
          <div className="rounded-xl bg-muted/50 p-6">
            <h4 className="font-semibold mb-3">Brand Statement</h4>
            <p className="text-muted-foreground leading-relaxed">{description}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button variant="outline" size="sm">
              <span className="mr-2">📥</span> Download Logo (SVG)
            </Button>
            <Button variant="outline" size="sm">
              <span className="mr-2">📥</span> Download Logo (PNG)
            </Button>
            <Button variant="outline" size="sm">
              <span className="mr-2">📦</span> Full Brand Kit
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Color Palette */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <span>🎨</span> Color System
            </CardTitle>
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              {colorSchemeName} Theme
            </span>
          </div>
          <CardDescription>CSS custom properties for consistent theming</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Primary Colors */}
          <div>
            <h4 className="font-semibold mb-4">Brand Colors</h4>
            <div className="grid gap-4 grid-cols-2 md:grid-cols-4 lg:grid-cols-6">
              {colors.slice(0, 6).map((color) => (
                <button
                  key={color.name}
                  onClick={() => copyToClipboard(`hsl(var(${color.variable}))`, color.name)}
                  className="group text-left"
                >
                  <div className={`h-20 rounded-lg ${color.class} mb-2 transition-transform group-hover:scale-105 shadow-sm`} />
                  <p className="font-medium text-sm">{color.name}</p>
                  <p className="text-xs text-muted-foreground font-mono">var({color.variable})</p>
                  {copied === color.name && (
                    <p className="text-xs text-primary mt-1">Copied!</p>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Semantic Colors */}
          <div>
            <h4 className="font-semibold mb-4">Semantic Colors</h4>
            <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
              {colors.slice(6).map((color) => (
                <button
                  key={color.name}
                  onClick={() => copyToClipboard(`hsl(var(${color.variable}))`, color.name)}
                  className="group text-left"
                >
                  <div className={`h-16 rounded-lg ${color.class} mb-2 transition-transform group-hover:scale-105 shadow-sm`} />
                  <p className="font-medium text-sm">{color.name}</p>
                  <p className="text-xs text-muted-foreground font-mono truncate">var({color.variable})</p>
                </button>
              ))}
            </div>
          </div>

          {/* Usage Examples */}
          <div className="rounded-xl bg-muted/30 p-6">
            <h4 className="font-semibold mb-4">Usage Examples</h4>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded bg-primary" />
                  <span className="text-sm">Primary — CTAs, links, active states</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded bg-muted" />
                  <span className="text-sm">Muted — Backgrounds, disabled states</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded bg-destructive" />
                  <span className="text-sm">Destructive — Errors, delete actions</span>
                </div>
              </div>
              <div className="font-mono text-sm bg-background rounded-lg p-4 border">
                <p className="text-muted-foreground">/* CSS Usage */</p>
                <p>background: <span className="text-primary">hsl(var(--primary))</span>;</p>
                <p>color: <span className="text-primary">hsl(var(--foreground))</span>;</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Typography */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span>📝</span> Typography Scale
          </CardTitle>
          <CardDescription>Font sizes, weights, and text styles</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-6">
            {typography.map((type) => (
              <div key={type.name} className="flex flex-col md:flex-row md:items-baseline gap-4 pb-6 border-b last:border-0 last:pb-0">
                <div className="md:w-32 shrink-0">
                  <p className="font-semibold">{type.name}</p>
                  <p className="text-xs text-muted-foreground font-mono">{type.size}</p>
                </div>
                <p className={`${type.size} ${type.weight} ${type.tracking}`}>{type.sample}</p>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-muted/30 p-6">
            <h4 className="font-semibold mb-3">Font Stack</h4>
            <code className="text-sm bg-background px-4 py-3 rounded-lg border block font-mono">
              font-family: var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif;
            </code>
            <p className="text-sm text-muted-foreground mt-3">
              We use Geist Sans as our primary typeface for its excellent readability and modern aesthetic.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Spacing & Layout */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span>📐</span> Spacing System
          </CardTitle>
          <CardDescription>Consistent spacing for layouts and components</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
            {spacing.map((space) => (
              <div key={space.name} className="text-center">
                <div className="border-2 border-dashed border-primary/30 rounded-lg mb-3 flex items-center justify-center" style={{ padding: space.value }}>
                  <div className="bg-primary/20 rounded w-full h-8" />
                </div>
                <p className="font-semibold text-sm">{space.name}</p>
                <p className="text-xs text-muted-foreground">{space.value}</p>
                <p className="text-xs text-muted-foreground font-mono">{space.class}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Border Radius */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span>⭕</span> Border Radius
          </CardTitle>
          <CardDescription>Corner radius options for UI elements</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 grid-cols-2 md:grid-cols-4 lg:grid-cols-7">
            {radii.map((radius) => (
              <div key={radius.name} className="text-center">
                <div className={`h-16 w-16 mx-auto bg-primary mb-3 ${radius.class}`} />
                <p className="font-semibold text-sm">{radius.name}</p>
                <p className="text-xs text-muted-foreground font-mono">{radius.class}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Components */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span>🧩</span> Component Library
          </CardTitle>
          <CardDescription>Pre-built UI components following the design system</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* Buttons */}
          <div>
            <h4 className="font-semibold mb-4">Buttons</h4>
            <div className="flex flex-wrap gap-3">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
              <Button variant="destructive">Destructive</Button>
            </div>
            <div className="flex flex-wrap gap-3 mt-3">
              <Button size="lg">Large</Button>
              <Button size="default">Default</Button>
              <Button size="sm">Small</Button>
              <Button size="icon">🔔</Button>
            </div>
          </div>

          {/* Cards */}
          <div>
            <h4 className="font-semibold mb-4">Cards</h4>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-xl border bg-card p-6 shadow-sm">
                <h5 className="font-semibold">Default Card</h5>
                <p className="text-sm text-muted-foreground mt-1">Standard card with subtle shadow.</p>
              </div>
              <div className="rounded-xl border bg-card p-6 shadow-lg">
                <h5 className="font-semibold">Elevated Card</h5>
                <p className="text-sm text-muted-foreground mt-1">More prominent with larger shadow.</p>
              </div>
              <div className="rounded-xl border-2 border-primary/20 bg-primary/5 p-6">
                <h5 className="font-semibold">Accent Card</h5>
                <p className="text-sm text-muted-foreground mt-1">Highlighted with brand color.</p>
              </div>
            </div>
          </div>

          {/* Badges */}
          <div>
            <h4 className="font-semibold mb-4">Badges & Status</h4>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                Primary
              </span>
              <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-sm font-medium">
                Secondary
              </span>
              <span className="inline-flex items-center rounded-full bg-green-500/10 px-3 py-1 text-sm font-medium text-green-600">
                Success
              </span>
              <span className="inline-flex items-center rounded-full bg-yellow-500/10 px-3 py-1 text-sm font-medium text-yellow-600">
                Warning
              </span>
              <span className="inline-flex items-center rounded-full bg-red-500/10 px-3 py-1 text-sm font-medium text-red-600">
                Error
              </span>
              <span className="inline-flex items-center rounded-full bg-muted px-3 py-1 text-sm font-medium text-muted-foreground">
                Muted
              </span>
            </div>
          </div>

          {/* Inputs */}
          <div>
            <h4 className="font-semibold mb-4">Form Elements</h4>
            <div className="grid gap-4 md:grid-cols-2 max-w-2xl">
              <div className="space-y-2">
                <label className="text-sm font-medium">Text Input</label>
                <input
                  type="text"
                  placeholder="Enter text..."
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Select</label>
                <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                  <option>Option 1</option>
                  <option>Option 2</option>
                  <option>Option 3</option>
                </select>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Voice & Tone */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span>💬</span> Voice & Tone
          </CardTitle>
          <CardDescription>How {projectName} communicates with users</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border-2 border-green-200 bg-green-50/50 p-6">
              <h4 className="font-semibold text-green-700 mb-4 flex items-center gap-2">
                <span>✓</span> Do
              </h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-0.5">•</span>
                  Be friendly, warm, and approachable
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-0.5">•</span>
                  Use clear, simple language everyone understands
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-0.5">•</span>
                  Be helpful and guide users to success
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-0.5">•</span>
                  Celebrate wins and acknowledge progress
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-0.5">•</span>
                  Use emojis sparingly for warmth ✨
                </li>
              </ul>
            </div>
            <div className="rounded-xl border-2 border-red-200 bg-red-50/50 p-6">
              <h4 className="font-semibold text-red-700 mb-4 flex items-center gap-2">
                <span>✗</span> Don&apos;t
              </h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">•</span>
                  Use jargon or overly technical terms
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">•</span>
                  Sound robotic or corporate
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">•</span>
                  Blame users for errors
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">•</span>
                  Over-promise or exaggerate
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">•</span>
                  Be condescending or dismissive
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
