import Link from "next/link";

export function Navbar() {
  const projectName = "SkillSprout";
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <nav className="flex h-16 items-center justify-between">
          <Link href="/" className="text-xl font-bold text-foreground hover:opacity-80 transition-opacity">
            <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              {projectName}
            </span>
          </Link>
          <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
            <li>
              <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/features" className="text-muted-foreground hover:text-foreground transition-colors">
                Features
              </Link>
            </li>
            <li>
              <Link href="/use-cases" className="text-muted-foreground hover:text-foreground transition-colors">
                Use Cases
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">
                About
              </Link>
            </li>
          </ul>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 transition-all hover:shadow-md"
            >
              Get Started Free
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
