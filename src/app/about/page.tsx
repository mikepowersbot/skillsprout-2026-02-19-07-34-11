import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";

export default function AboutPage() {
  const projectName = "SkillSprout";
  const description = "SkillSprout is a micro-SaaS for freelancers and gig workers that uses AI to analyze industry trends and suggest personalized skill upgrades. It helps you stay ahead of market changes, future-proof your career, and command higher rates. With real-time insights, you can make informed decisions about your professional development.";
  const values = ["Future-proof your career against automation and market shifts.","Increase your earning potential by mastering high-demand skills.","Reduce time spent on research with automated trend analysis.","Enhance your professional appeal to clients and employers."];

  const team = [
    { name: "Alex Rivera", role: "Founder & CEO", emoji: "👩‍💼" },
    { name: "Jordan Chen", role: "Head of Product", emoji: "👨‍💻" },
    { name: "Sam Williams", role: "Lead Designer", emoji: "🎨" },
    { name: "Taylor Kim", role: "Engineering Lead", emoji: "⚙️" },
  ];

  const timeline = [
    { year: "2023", event: "The idea for " + projectName + " was born", emoji: "💡" },
    { year: "2024", event: "Launched beta with 100 early users", emoji: "🚀" },
    { year: "2024", event: "Reached 10,000 active users", emoji: "📈" },
    { year: "2025", event: "Expanded to serve teams worldwide", emoji: "🌍" },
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
              👋 About Us
            </span>
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              We&apos;re building the future of
              <br />
              <span className="text-primary">productive work</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
              {description}
            </p>
          </div>
        </section>

        {/* Mission */}
        <section className="py-20 md:py-28 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid gap-12 lg:grid-cols-2 items-center max-w-6xl mx-auto">
              <div>
                <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary mb-4">
                  Our Mission
                </span>
                <h2 className="text-3xl font-bold md:text-4xl">
                  Making work feel less like work
                </h2>
                <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                  We started {projectName} because we were frustrated with existing tools. 
                  They were either too complex, too slow, or just plain ugly.
                </p>
                <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                  So we built something different — a tool that&apos;s powerful enough for 
                  enterprises but simple enough that anyone can pick it up in minutes.
                </p>
                <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                  Our goal? To give you back your time so you can focus on what actually matters.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { number: "10K+", label: "Active users", emoji: "👥" },
                  { number: "50M+", label: "Tasks completed", emoji: "✅" },
                  { number: "99.9%", label: "Uptime", emoji: "🔒" },
                  { number: "4.9/5", label: "User rating", emoji: "⭐" },
                ].map((stat, i) => (
                  <Card key={i} className="text-center p-6">
                    <span className="text-3xl mb-2 block">{stat.emoji}</span>
                    <p className="text-3xl font-bold">{stat.number}</p>
                    <p className="text-muted-foreground text-sm">{stat.label}</p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 md:py-28">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="text-center mb-16">
              <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary mb-4">
                Our Values
              </span>
              <h2 className="text-3xl font-bold md:text-4xl">
                What we believe in
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {values.map((value: string, i: number) => (
                <div key={i} className="flex items-center gap-4 p-6 rounded-xl border bg-card hover:shadow-md transition-all">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-xl font-bold">
                    {i + 1}
                  </span>
                  <span className="text-lg font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20 md:py-28 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary mb-4">
                Our Team
              </span>
              <h2 className="text-3xl font-bold md:text-4xl">
                Meet the humans behind {projectName}
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                A small but mighty team obsessed with building great software.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
              {team.map((member, i) => (
                <Card key={i} className="text-center p-6 hover:shadow-lg transition-all">
                  <div className="h-20 w-20 mx-auto rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center text-4xl mb-4">
                    {member.emoji}
                  </div>
                  <h3 className="font-semibold text-lg">{member.name}</h3>
                  <p className="text-muted-foreground">{member.role}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20 md:py-28">
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="text-center mb-16">
              <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary mb-4">
                Our Story
              </span>
              <h2 className="text-3xl font-bold md:text-4xl">
                The {projectName} journey
              </h2>
            </div>
            <div className="space-y-6">
              {timeline.map((item, i) => (
                <div key={i} className="flex gap-6 items-start">
                  <div className="flex flex-col items-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-2xl">
                      {item.emoji}
                    </span>
                    {i < timeline.length - 1 && (
                      <div className="w-0.5 h-full bg-border mt-2" />
                    )}
                  </div>
                  <div className="pb-8">
                    <p className="text-sm font-medium text-primary">{item.year}</p>
                    <p className="text-lg font-medium mt-1">{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 md:py-28 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">
              Want to join our story?
            </h2>
            <p className="mt-4 text-lg opacity-90 max-w-xl mx-auto">
              We&apos;re always looking for talented people who share our vision.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <Link
                href="/signup"
                className="inline-flex h-12 items-center justify-center rounded-lg bg-background text-foreground px-8 text-base font-medium shadow-lg hover:shadow-xl transition-all"
              >
                Try {projectName} Free
              </Link>
              <Link
                href="/features"
                className="inline-flex h-12 items-center justify-center rounded-lg border-2 border-primary-foreground/30 px-8 text-base font-medium hover:bg-primary-foreground/10 transition-all"
              >
                See Features
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
