import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  const projectName = "SkillSprout";
  const tagline = "Grow Skills, Grow Income: AI for Freelancers";
  const heroDescription = "SkillSprout is a micro-SaaS for freelancers and gig workers that uses AI to analyze industry trends and suggest personalized skill upgrades. It helps you stay ahead of market changes, future-proof your career, and command higher rates. With real-time insights, you can make informed decisions about your professional development.";
  const features = [{"title":"AI Trend Analysis","description":"Continuously monitors and analyzes industry trends to identify emerging and in-demand skills."},{"title":"Personalized Skill Recommendations","description":"Provides tailored skill upgrade suggestions based on your current expertise, goals, and market needs."},{"title":"Career Growth Planner","description":"Offers a structured roadmap to help you acquire new skills systematically and track your progress."}];
  const benefits = ["Future-proof your career against automation and market shifts.","Increase your earning potential by mastering high-demand skills.","Reduce time spent on research with automated trend analysis.","Enhance your professional appeal to clients and employers."];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-primary/10" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
          <div className="container relative mx-auto flex flex-col items-center justify-center gap-8 px-4 py-24 text-center md:py-32 lg:py-40">
            <div className="inline-flex items-center rounded-full border bg-background/80 px-4 py-1.5 text-sm backdrop-blur">
              <span className="mr-2">✨</span>
              <span className="text-muted-foreground">Welcome to the future of productivity</span>
            </div>
            <h1 className="max-w-4xl text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
              <span className="bg-gradient-to-r from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent">
                {projectName}
              </span>
            </h1>
            <p className="text-xl font-medium text-primary md:text-2xl">
              {tagline}
            </p>
            <p className="max-w-2xl text-lg text-muted-foreground leading-relaxed">
              {heroDescription}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <Link
                href="/signup"
                className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-8 text-base font-medium text-primary-foreground shadow-lg hover:bg-primary/90 transition-all hover:shadow-xl hover:-translate-y-0.5"
              >
                Start Free Today →
              </Link>
              <Link
                href="/features"
                className="inline-flex h-12 items-center justify-center rounded-lg border-2 border-primary/20 bg-background px-8 text-base font-medium hover:bg-primary/5 transition-all"
              >
                See How It Works
              </Link>
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              No credit card required · Free forever plan available
            </p>
          </div>
        </section>

        {/* Social Proof */}
        <section className="border-y bg-muted/30">
          <div className="container mx-auto px-4 py-8">
            <p className="text-center text-sm text-muted-foreground mb-6">Trusted by teams at</p>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-60">
              {["Acme Corp", "Globex", "Initech", "Umbrella", "Stark"].map((company) => (
                <span key={company} className="text-lg font-semibold tracking-tight">
                  {company}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Features Preview */}
        <section className="py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary mb-4">
                Features
              </span>
              <h2 className="text-3xl font-bold md:text-4xl">
                Everything you need to succeed
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                {projectName} gives you all the tools to work smarter, not harder.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {features.map((feature: { title: string; description: string }, i: number) => (
                <Card key={i} className="relative overflow-hidden border-2 hover:border-primary/50 transition-all hover:shadow-lg group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" />
                  <CardHeader>
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-2xl mb-4">
                      {["🚀", "⚡", "🎯"][i] || "✨"}
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-12 text-center">
              <Link
                href="/features"
                className="inline-flex items-center text-primary hover:underline font-medium"
              >
                Explore all features <span className="ml-1">→</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-20 md:py-28 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <div>
                <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary mb-4">
                  Why {projectName}?
                </span>
                <h2 className="text-3xl font-bold md:text-4xl">
                  Built for people who get things done
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  We&apos;ve obsessed over every detail so you can focus on what matters most.
                </p>
                <ul className="mt-8 space-y-4">
                  {benefits.map((benefit: string, i: number) => (
                    <li key={i} className="flex items-center gap-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-500/10 text-green-600 text-sm">
                        ✓
                      </span>
                      <span className="font-medium">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                  <div className="text-center p-8">
                    <span className="text-8xl">📊</span>
                    <p className="mt-4 text-muted-foreground">Dashboard preview</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonial */}
        <section className="py-20 md:py-28">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <div className="text-5xl mb-6">💬</div>
            <blockquote className="text-2xl md:text-3xl font-medium leading-relaxed">
              &quot;{projectName} transformed how our team works. We&apos;re 3x more productive and actually enjoy using it every day.&quot;
            </blockquote>
            <div className="mt-8">
              <p className="font-semibold">Sarah Chen</p>
              <p className="text-muted-foreground">Head of Product, Acme Corp</p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-28 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">
              Ready to transform your workflow?
            </h2>
            <p className="mt-4 text-lg opacity-90 max-w-xl mx-auto">
              Join thousands of happy users. Start free, upgrade when you&apos;re ready.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <Link
                href="/signup"
                className="inline-flex h-12 items-center justify-center rounded-lg bg-background text-foreground px-8 text-base font-medium shadow-lg hover:shadow-xl transition-all"
              >
                Get Started Free
              </Link>
              <Link
                href="/use-cases"
                className="inline-flex h-12 items-center justify-center rounded-lg border-2 border-primary-foreground/30 px-8 text-base font-medium hover:bg-primary-foreground/10 transition-all"
              >
                See Use Cases
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
