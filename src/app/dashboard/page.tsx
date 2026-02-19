import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function DashboardOverview() {
  const projectName = "SkillSprout";
  const tagline = "Grow Skills, Grow Income: AI for Freelancers";

  const stats = [
    { label: "Total Projects", value: "12", change: "+2 this week", trend: "up" },
    { label: "Active Tasks", value: "8", change: "3 due today", trend: "neutral" },
    { label: "Completed", value: "47", change: "+12 this month", trend: "up" },
    { label: "Team Members", value: "5", change: "1 pending", trend: "neutral" },
  ];

  const recentActivity = [
    { action: "New project created", detail: "Marketing Campaign Q1", time: "2 hours ago", emoji: "🎉" },
    { action: "Task completed", detail: "Update landing page copy", time: "5 hours ago", emoji: "✅" },
    { action: "Comment added", detail: "Great progress on the design!", time: "1 day ago", emoji: "💬" },
    { action: "File uploaded", detail: "brand-assets-v2.zip", time: "2 days ago", emoji: "📎" },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold">Overview</h1>
        <p className="text-muted-foreground mt-1">
          Here&apos;s what&apos;s happening with {projectName} today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Card key={i} className="relative overflow-hidden">
            <CardHeader className="pb-2">
              <CardDescription className="text-xs uppercase tracking-wider">{stat.label}</CardDescription>
              <CardTitle className="text-4xl font-bold">{stat.value}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className={`text-sm ${stat.trend === "up" ? "text-green-600" : "text-muted-foreground"}`}>
                {stat.change}
              </p>
            </CardContent>
            <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-primary/5" />
          </Card>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Activity */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span>📋</span> Recent Activity
            </CardTitle>
            <CardDescription>Stay up to date with your team&apos;s latest actions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((item, i) => (
                <div key={i} className="flex items-start gap-4 rounded-lg border p-4 transition-colors hover:bg-muted/50">
                  <span className="text-2xl">{item.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium">{item.action}</p>
                    <p className="text-sm text-muted-foreground truncate">{item.detail}</p>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">{item.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span>⚡</span> Quick Actions
            </CardTitle>
            <CardDescription>Jump right into common tasks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full justify-start gap-2" variant="default">
              <span>➕</span> Create New Project
            </Button>
            <Button className="w-full justify-start gap-2" variant="outline">
              <span>📝</span> Add Task
            </Button>
            <Button className="w-full justify-start gap-2" variant="outline">
              <span>👥</span> Invite Team Member
            </Button>
            <Button className="w-full justify-start gap-2" variant="outline">
              <span>📊</span> View Analytics
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Getting Started */}
      <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span>🚀</span> Getting Started with {projectName}
          </CardTitle>
          <CardDescription>{tagline}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { step: "1", title: "Set up your workspace", desc: "Customize your dashboard and preferences to match your workflow.", done: true },
              { step: "2", title: "Create your first project", desc: "Start organizing your work by creating a new project.", done: false },
              { step: "3", title: "Invite your team", desc: "Collaborate better by bringing your team on board.", done: false },
            ].map((item, i) => (
              <div key={i} className={`rounded-xl border bg-card p-5 ${item.done ? "border-green-500/30 bg-green-500/5" : ""}`}>
                <div className={`flex h-10 w-10 items-center justify-center rounded-full text-lg font-bold ${
                  item.done ? "bg-green-500 text-white" : "bg-primary/10 text-primary"
                }`}>
                  {item.done ? "✓" : item.step}
                </div>
                <h3 className="mt-4 font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
