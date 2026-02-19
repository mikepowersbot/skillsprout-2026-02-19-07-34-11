"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: "📊" },
  { href: "/dashboard/analytics", label: "Analytics", icon: "📈" },
  { href: "/dashboard/brand", label: "Brand Guidelines", icon: "🎨" },
  { href: "/dashboard/settings", label: "Settings", icon: "⚙️" },
  { href: "/dashboard/account", label: "Account", icon: "👤" },
];

export function DashboardSidebar() {
  const projectName = "SkillSprout";
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r bg-card">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center border-b px-6">
          <Link href="/" className="text-lg font-bold">
            <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              {projectName}
            </span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 p-4">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Menu
          </p>
          {navItems.map((item) => {
            const isActive = pathname === item.href || 
              (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <span className="text-base">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom section */}
        <div className="border-t p-4">
          <div className="rounded-lg bg-muted/50 p-4">
            <p className="text-sm font-medium">Need help?</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Check our docs or reach out to support.
            </p>
            <Link
              href="/about"
              className="mt-3 inline-flex h-8 items-center justify-center rounded-md bg-background px-3 text-xs font-medium shadow-sm hover:bg-accent transition-colors"
            >
              Learn More
            </Link>
          </div>
          <Link
            href="/"
            className="mt-4 flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Back to Website
          </Link>
        </div>
      </div>
    </aside>
  );
}
