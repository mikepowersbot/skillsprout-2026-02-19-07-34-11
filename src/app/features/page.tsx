import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FeaturesPage() {
  const projectName = "SkillSprout";
  const features = [{"title":"AI Trend Analysis","description":"Continuously monitors and analyzes industry trends to identify emerging and in-demand skills."},{"title":"Personalized Skill Recommendations","description":"Provides tailored skill upgrade suggestions based on your current expertise, goals, and market needs."},{"title":"Career Growth Planner","description":"Offers a structured roadmap to help you acquire new skills systematically and track your progress."}];
  const benefits = ["Future-proof your career against automation and market shifts.","Increase your earning potential by mastering high-demand skills.","Reduce time spent on research with automated trend analysis.","Enhance your professional appeal to clients and employers."];

  const featureIcons = ["🚀", "⚡", "🎯", "🔒", "📊", "🤝"];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden py-20 md:py-28">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-primary/10" />
          <div className="container relative mx-auto px-4 text-center">
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary mb-4">
              ✨ Features
            </span>
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Powerful features,
              <br />
              <span className="text-primary">simple to use</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
              {projectName} packs everything you need into an intuitive package. 
              No bloat, no confusion — just tools that work.
            </p>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature: { title: string; description: string }, i: number) => (
                <Card key={i} className="relative overflow-hidden hover:shadow-lg transition-all group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" />
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-2xl">
                        {featureIcons[i % featureIcons.length]}
                      </span>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Highlight Feature */}
        <section className="py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <div className="order-2 lg:order-1">
                <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary mb-4">
                  Spotlight
                </span>
                <h2 className="text-3xl font-bold md:text-4xl">
                  Built for speed, designed for humans
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  We&apos;ve spent countless hours perfecting every interaction. 
                  The result? Software that feels like an extension of your mind.
                </p>
                <ul className="mt-8 space-y-4">
                  {["Lightning-fast performance", "Intuitive interface", "Works offline", "Real-time sync"].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-500/10 text-green-600 text-sm">
                        ✓
                      </span>
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="order-1 lg:order-2">
                <div className="aspect-video rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                  <span className="text-8xl">⚡</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-20 md:py-28 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary mb-4">
                Benefits
              </span>
              <h2 className="text-3xl font-bold md:text-4xl">
                What you&apos;ll love about {projectName}
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
              {benefits.map((benefit: string, i: number) => (
                <div key={i} className="flex items-center gap-3 p-5 rounded-xl border bg-card hover:shadow-md transition-all">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-500/10 text-green-600 text-lg">
                    ✓
                  </span>
                  <span className="font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison */}
        <section className="py-20 md:py-28">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold md:text-4xl">
                Why teams switch to {projectName}
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="rounded-xl border-2 border-red-200 bg-red-50/50 p-6">
                <h3 className="font-semibold text-red-700 mb-4 flex items-center gap-2">
                  <span>😫</span> Before {projectName}
                </h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-red-500">✗</span>
                    Scattered tools and data silos
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500">✗</span>
                    Hours wasted on manual work
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500">✗</span>
                    Confusing interfaces
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500">✗</span>
                    Poor team collaboration
                  </li>
                </ul>
              </div>
              <div className="rounded-xl border-2 border-green-200 bg-green-50/50 p-6">
                <h3 className="font-semibold text-green-700 mb-4 flex items-center gap-2">
                  <span>🎉</span> After {projectName}
                </h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    Everything in one place
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    Automated workflows save hours
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    Intuitive, joyful to use
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    Seamless team sync
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 md:py-28 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">
              Experience the difference
            </h2>
            <p className="mt-4 text-lg opacity-90 max-w-xl mx-auto">
              See why teams are switching to {projectName}. Start free today.
            </p>
            <Link
              href="/signup"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-background text-foreground px-8 text-base font-medium shadow-lg hover:shadow-xl transition-all mt-8"
            >
              Get Started Free →
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
