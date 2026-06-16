import { Link } from "@tanstack/react-router"
import {
  ArrowRight,
  BarChart3,
  BrainCircuit,
  CheckCircle2,
  FileText,
  ShieldCheck,
  Upload,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

const analysisModules = [
  "Fine-grained Polarity",
  "Aspect-Based Sentiment",
  "Emotion Detection",
  "Intent Classification",
  "Sarcasm Detection",
  "Keyword Scoring",
  "Topic Modeling",
  "Temporal Trend",
  "Confidence Scoring",
]

const previewRows = [
  ["Positive", "Joy", "Compliment", "94%"],
  ["Negative", "Anger", "Complaint", "86%"],
  ["Neutral", "-", "General", "54%"],
]

function ProductPreview() {
  return (
    <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-lg border bg-card shadow-sm">
      <div className="flex h-11 items-center justify-between border-b px-4">
        <div className="text-sm font-semibold">SentiScan</div>
        <div className="hidden items-center gap-2 text-xs text-muted-foreground sm:flex">
          <span>customer_reviews_q2.csv</span>
          <span>-</span>
          <span>2,847 entries</span>
          <span>-</span>
          <span>4.3s</span>
        </div>
        <Button size="sm">Export PDF</Button>
      </div>

      <div className="grid min-h-80 md:grid-cols-[14rem_1fr]">
        <aside className="border-r bg-sidebar p-4">
          <div className="mb-4 text-xs font-semibold uppercase text-muted-foreground">
            Analysis Themes
          </div>
          <div className="flex flex-col gap-2">
            {analysisModules.slice(0, 6).map((module, index) => (
              <div
                key={module}
                className={
                  index === 0
                    ? "flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-primary-foreground"
                    : "flex items-center gap-2 rounded-lg px-3 py-2 text-muted-foreground"
                }
              >
                <span className="flex size-7 items-center justify-center rounded-md bg-background/15 text-xs">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="truncate text-sm font-medium">{module}</span>
              </div>
            ))}
          </div>
        </aside>

        <section className="flex flex-col gap-4 p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-sm text-muted-foreground">
                Results -- 09. Confidence Scoring
              </div>
              <h2 className="mt-1 text-xl font-semibold tracking-normal">
                Production-ready sentiment intelligence
              </h2>
            </div>
            <Badge variant="secondary">Mock backend</Badge>
          </div>

          <div className="rounded-lg border-l-4 border-l-primary bg-background p-4">
            <div className="flex items-start gap-3">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
                <BrainCircuit />
              </div>
              <div>
                <div className="text-sm font-semibold">AI Insight</div>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  Sentiment, emotion, intent, sarcasm, topics, trends, and
                  confidence are generated from one CSV workflow.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ["2,847", "total entries"],
              ["68%", "positive or above"],
              ["87%", "avg confidence"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-lg border bg-background p-4">
                <div className="text-2xl font-semibold tracking-normal">
                  {value}
                </div>
                <div className="text-sm text-muted-foreground">{label}</div>
              </div>
            ))}
          </div>

          <div className="rounded-lg border bg-background">
            {previewRows.map((row) => (
              <div
                key={row.join("-")}
                className="grid grid-cols-4 gap-3 border-b px-4 py-3 text-sm last:border-b-0"
              >
                {row.map((cell) => (
                  <span key={cell} className="truncate text-muted-foreground">
                    {cell}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

function App() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <nav className="border-b bg-card">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="text-base font-semibold">
            SentiScan
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link to="/analysis/$themeId" params={{ themeId: "fine-grained-polarity" }}>
                View demo
              </Link>
            </Button>
            <Button size="sm" asChild>
              <Link to="/upload">
                Upload CSV
                <Upload data-icon="inline-end" />
              </Link>
            </Button>
          </div>
        </div>
      </nav>

      <section className="border-b bg-muted">
        <div className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-7xl flex-col justify-center gap-8 px-4 py-10 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge variant="secondary">CSV sentiment analysis workspace</Badge>
            <h1 className="mt-5 text-5xl font-semibold tracking-normal sm:text-6xl">
              SentiScan
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
              Upload a customer text dataset and inspect sentiment, emotion,
              intent, sarcasm, keyword, topic, temporal, and confidence signals
              without writing code.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <Link to="/upload">
                  Start with CSV
                  <ArrowRight data-icon="inline-end" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link
                  to="/analysis/$themeId"
                  params={{ themeId: "fine-grained-polarity" }}
                >
                  Explore mock results
                </Link>
              </Button>
            </div>
          </div>

          <ProductPreview />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
        <Card className="rounded-lg shadow-none">
          <CardHeader>
            <CardTitle>Built for review datasets</CardTitle>
            <CardDescription>
              The current flow accepts CSV files, maps text and timestamp
              columns, then opens a full mocked results suite.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-3">
            {[
              [FileText, "CSV only"],
              [BarChart3, "9 analyses"],
              [ShieldCheck, "Mock contract"],
            ].map(([Icon, label]) => (
              <div key={label as string} className="flex items-center gap-2">
                <span className="flex size-8 items-center justify-center rounded-md bg-accent text-accent-foreground">
                  <Icon />
                </span>
                <span className="text-sm font-medium">{label as string}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="rounded-lg shadow-none">
          <CardHeader>
            <CardTitle>Analysis coverage</CardTitle>
            <CardDescription>
              Every sidebar route now has mock data and a corresponding results
              screen for backend integration.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {analysisModules.map((module) => (
              <Badge key={module} variant="secondary">
                <CheckCircle2 />
                {module}
              </Badge>
            ))}
          </CardContent>
        </Card>
      </section>

      <Separator />

      <footer className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-sm text-muted-foreground sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <span>SentiScan mock frontend</span>
        <span>Upload route, results routes, and backend docs are ready.</span>
      </footer>
    </main>
  )
}

export default App
