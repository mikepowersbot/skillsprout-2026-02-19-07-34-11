import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function UseCasesPage() {
  const projectName = "SkillSprout";
  const useCases = [{"title":"Freelance Writer","description":"A content writer uses SkillSprout to learn SEO and video scripting skills to expand service offerings and increase earnings."},{"title":"Tech Gig Worker","description":"A web developer stays competitive by acquiring AI and cloud computing skills recommended by the platform."},{"title":"Consultant Transition","description":"A management consultant pivots to a niche by upskilling in data science, leading to higher-value projects."}];

  const useCaseIcons = ["👥", "🏢", "🚀", "📱", "🎯", "💡"];

  const testimonials = [
    { quote: "We cut our meeting time in half.", author: "Mike R.", role: "Engineering Lead", emoji: "⚡" },
    { quote: "Finally, a tool that just works.", author: "Lisa T.", role: "Product Manager", emoji: "✨" },
    { quote: "Our team actually enjoys using this.", author: "James K.", role: "Startup Founder", emoji: "💜" },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden py-20 md:py-28">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-primary/10" />
          <div className="container relative mx-auto px-4 text-center">
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary mb-4">
              🎯 Use Cases
            </span>
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Built for how
              <br />
              <span className="text-primary">you actually work</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
              Whether you&apos;re a solo creator or leading a team of hundreds, 
              {projectName} adapts to your workflow — not the other way around.
            </p>
          </div>
        </section>

        {/* Use Cases Grid */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {useCases.map((useCase: { title: string; description: string }, i: number) => (
                <Card key={i} className="relative overflow-hidden hover:shadow-xl transition-all group border-2 hover:border-primary/50">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" />
                  <CardHeader>
                    <span className="text-5xl mb-4 block">{useCaseIcons[i % useCaseIcons.length]}</span>
                    <CardTitle className="text-2xl">{useCase.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed text-lg">{useCase.description}</p>
                    <Link href="/signup" className="inline-flex items-center text-primary font-medium mt-4 hover:underline">
                      Learn more <span className="ml-1">→</span>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Success Stories */}
        <section className="py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary mb-4">
                Success Stories
              </span>
              <h2 className="text-3xl font-bold md:text-4xl">
                Loved by teams everywhere
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
              {testimonials.map((t, i) => (
                <Card key={i} className="text-center p-6">
                  <span className="text-4xl mb-4 block">{t.emoji}</span>
                  <p className="text-lg font-medium mb-4">&quot;{t.quote}&quot;</p>
                  <p className="font-semibold">{t.author}</p>
                  <p className="text-sm text-muted-foreground">{t.role}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Industries */}
        <section className="py-20 md:py-28 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold md:text-4xl">
                Trusted across industries
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                From startups to enterprises, {projectName} powers teams in every sector.
              </p>
            </div>
            <div className="grid gap-4 grid-cols-2 md:grid-cols-4 max-w-4xl mx-auto">
              {[
                { name: "Technology", emoji: "💻" },
                { name: "Finance", emoji: "💰" },
                { name: "Healthcare", emoji: "🏥" },
                { name: "Education", emoji: "📚" },
                { name: "Retail", emoji: "🛒" },
                { name: "Media", emoji: "📺" },
                { name: "Non-profit", emoji: "🤝" },
                { name: "Government", emoji: "🏛️" },
              ].map((industry, i) => (
                <div key={i} className="flex items-center gap-3 p-4 rounded-xl border bg-card hover:shadow-md transition-all">
                  <span className="text-2xl">{industry.emoji}</span>
                  <span className="font-medium">{industry.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 md:py-28 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">
              What will you build with {projectName}?
            </h2>
            <p className="mt-4 text-lg opacity-90 max-w-xl mx-auto">
              Join thousands of teams who&apos;ve found a better way to work.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <Link
                href="/signup"
                className="inline-flex h-12 items-center justify-center rounded-lg bg-background text-foreground px-8 text-base font-medium shadow-lg hover:shadow-xl transition-all"
              >
                Start Building →
              </Link>
              <Link
                href="/features"
                className="inline-flex h-12 items-center justify-center rounded-lg border-2 border-primary-foreground/30 px-8 text-base font-medium hover:bg-primary-foreground/10 transition-all"
              >
                View Features
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
