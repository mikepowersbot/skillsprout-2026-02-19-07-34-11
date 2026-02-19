import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function AnalyticsPage() {
  const projectName = "SkillSprout";

  const metrics = [
    { label: "Page Views", value: "24,521", change: "+18%", period: "vs last month" },
    { label: "Unique Visitors", value: "8,942", change: "+12%", period: "vs last month" },
    { label: "Bounce Rate", value: "34.2%", change: "-5%", period: "vs last month" },
    { label: "Avg. Session", value: "4m 32s", change: "+8%", period: "vs last month" },
  ];

  const topPages = [
    { page: "/", views: "8,234", percentage: 34 },
    { page: "/features", views: "4,521", percentage: 18 },
    { page: "/about", views: "3,102", percentage: 13 },
    { page: "/use-cases", views: "2,845", percentage: 12 },
    { page: "/signup", views: "2,341", percentage: 10 },
  ];

  const sources = [
    { source: "Direct", visits: "4,231", icon: "🔗" },
    { source: "Google Search", visits: "3,892", icon: "🔍" },
    { source: "Social Media", visits: "2,103", icon: "📱" },
    { source: "Referrals", visits: "1,456", icon: "🤝" },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold">Analytics</h1>
        <p className="text-muted-foreground mt-1">
          Track performance and understand how people interact with {projectName}.
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, i) => (
          <Card key={i}>
            <CardHeader className="pb-2">
              <CardDescription>{metric.label}</CardDescription>
              <CardTitle className="text-3xl font-bold">{metric.value}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm">
                <span className={metric.change.startsWith("+") ? "text-green-600" : metric.change.startsWith("-") && metric.label !== "Bounce Rate" ? "text-red-600" : "text-green-600"}>
                  {metric.change}
                </span>
                <span className="text-muted-foreground"> {metric.period}</span>
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts placeholder */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span>📈</span> Traffic Overview
          </CardTitle>
          <CardDescription>Visitors over the last 30 days</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 rounded-lg border-2 border-dashed border-muted flex items-center justify-center bg-muted/20">
            <div className="text-center">
              <p className="text-4xl mb-2">📊</p>
              <p className="text-muted-foreground">Chart visualization would go here</p>
              <p className="text-xs text-muted-foreground mt-1">Integrate with your preferred charting library</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Top Pages */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span>📄</span> Top Pages
            </CardTitle>
            <CardDescription>Most visited pages this month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topPages.map((page, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{page.page}</span>
                    <span className="text-muted-foreground">{page.views} views</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div 
                      className="h-full bg-primary rounded-full transition-all"
                      style={{ width: `${page.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Traffic Sources */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span>🌐</span> Traffic Sources
            </CardTitle>
            <CardDescription>Where your visitors come from</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {sources.map((source, i) => (
                <div key={i} className="flex items-center gap-4 rounded-lg border p-4">
                  <span className="text-2xl">{source.icon}</span>
                  <div className="flex-1">
                    <p className="font-medium">{source.source}</p>
                    <p className="text-sm text-muted-foreground">{source.visits} visits</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
