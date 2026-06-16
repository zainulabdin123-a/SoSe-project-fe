import { useParams } from "@tanstack/react-router"
import {
  Angry,
  CircleHelp,
  Bot,
  Download,
  Frown,
  Heart,
  Laugh,
  Lightbulb,
  Meh,
  Smile,
  TriangleAlert,
  Zap,
  type LucideIcon,
} from "lucide-react"

import { analysisThemes } from "@/components/analysis-layout"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import mockResults from "@/data/mock-results.json"

const toneStyles = {
  strongPositive: "bg-[var(--chart-1)]",
  positive: "bg-[var(--accent-foreground)]",
  neutral: "bg-muted-foreground/25",
  negative: "bg-destructive/40",
  strongNegative: "bg-destructive",
}

type PolarityTone = keyof typeof toneStyles

function getToneClass(tone: string) {
  return toneStyles[tone as PolarityTone] ?? toneStyles.neutral
}

const emotionStyles = {
  joy: {
    bar: "bg-[var(--chart-4)]",
    card: "bg-[color-mix(in_oklch,var(--chart-4),white_68%)]",
    icon: Laugh,
  },
  sadness: {
    bar: "bg-[var(--chart-3)]",
    card: "bg-[color-mix(in_oklch,var(--chart-3),white_76%)]",
    icon: Frown,
  },
  anger: {
    bar: "bg-destructive",
    card: "bg-destructive/15",
    icon: Angry,
  },
  surprise: {
    bar: "bg-[var(--chart-1)]",
    card: "bg-accent",
    icon: Zap,
  },
  fear: {
    bar: "bg-[var(--chart-5)]",
    card: "bg-[color-mix(in_oklch,var(--chart-5),white_78%)]",
    icon: Meh,
  },
  disgust: {
    bar: "bg-[var(--chart-2)]",
    card: "bg-[color-mix(in_oklch,var(--chart-2),white_78%)]",
    icon: Smile,
  },
}

type EmotionTone = keyof typeof emotionStyles

function getEmotionStyle(tone: string): {
  bar: string
  card: string
  icon: LucideIcon
} {
  return emotionStyles[tone as EmotionTone] ?? emotionStyles.joy
}

const intentStyles = {
  complaint: {
    bar: "bg-destructive/60",
    card: "bg-destructive/15 text-destructive",
    icon: TriangleAlert,
  },
  compliment: {
    bar: "bg-[var(--chart-1)]",
    card: "bg-accent text-accent-foreground",
    icon: Heart,
  },
  suggestion: {
    bar: "bg-[var(--chart-3)]",
    card: "bg-[color-mix(in_oklch,var(--chart-3),white_78%)] text-foreground",
    icon: Lightbulb,
  },
  inquiry: {
    bar: "bg-[var(--chart-4)]",
    card: "bg-[color-mix(in_oklch,var(--chart-4),white_72%)] text-foreground",
    icon: CircleHelp,
  },
  general: {
    bar: "bg-muted-foreground/25",
    card: "bg-muted text-muted-foreground",
    icon: Meh,
  },
}

type IntentTone = keyof typeof intentStyles

function getIntentStyle(tone: string): {
  bar: string
  card: string
  icon: LucideIcon
} {
  return intentStyles[tone as IntentTone] ?? intentStyles.general
}

function ResultsHeader({
  title,
  filters,
}: {
  title: string
  filters: string[]
}) {
  return (
    <>
      <header className="flex flex-col gap-4 border-b pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 items-center gap-2 text-sm">
          <span className="text-muted-foreground">Results</span>
          <span aria-hidden="true">--</span>
          <span className="truncate font-semibold">{title}</span>
        </div>
        <div className="flex items-center gap-2">
          <Button type="button" variant="outline" size="sm">
            -- Previous
          </Button>
          <Button type="button" variant="outline" size="sm">
            Next --
          </Button>
        </div>
      </header>

      <section className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted-foreground">Filter:</span>
          {filters.map((filter, index) => (
            <Button
              key={filter}
              type="button"
              variant={index === 0 ? "default" : "outline"}
              size="sm"
              className="rounded-full"
            >
              {filter}
            </Button>
          ))}
        </div>

        <label className="flex items-center gap-2 text-xs text-muted-foreground">
          Exclude sarcasm
          <Switch />
        </label>
      </section>
    </>
  )
}

function InsightCard({ title, insight }: { title: string; insight: string }) {
  return (
    <Card className="rounded-lg border-l-4 border-l-primary shadow-none">
      <CardHeader className="flex-row items-start gap-3">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
          <Bot />
        </div>
        <div className="flex flex-col gap-1">
          <CardTitle className="text-sm">AI Insight -- {title}</CardTitle>
          <CardDescription className="max-w-5xl leading-6">
            {insight}
          </CardDescription>
        </div>
      </CardHeader>
    </Card>
  )
}

function ResultsFooter({ items }: { items: string[] }) {
  return (
    <footer className="flex flex-col gap-3 border-t bg-muted px-4 py-3 lg:flex-row lg:items-center lg:justify-between lg:px-6">
      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <span>Results include:</span>
        {items.map((item) => (
          <Badge key={item} variant="secondary">
            {item}
          </Badge>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <Button type="button" variant="outline" size="sm">
          <Download data-icon="inline-start" />
          Download CSV
        </Button>
        <Button type="button" size="sm">
          <Download data-icon="inline-start" />
          Download PDF Report
        </Button>
      </div>
    </footer>
  )
}

function FineGrainedPolarityPage() {
  const result = mockResults.fineGrainedPolarity

  return (
    <main className="flex min-h-[calc(100vh-3rem)] flex-col bg-background">
      <div className="flex flex-1 flex-col gap-4 p-4 lg:p-6">
        <ResultsHeader title="01. Fine grained Polarity" filters={result.filters} />
        <InsightCard title="Fine-grained Polarity" insight={result.insight} />

        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {result.summary.map((item) => (
            <Card key={item.label} className="rounded-lg shadow-none">
              <CardContent className="p-4">
                <div className="text-2xl font-semibold tracking-normal">
                  {item.value}
                </div>
                <div className="text-sm text-muted-foreground">{item.label}</div>
              </CardContent>
            </Card>
          ))}
        </section>

        <section className="grid flex-1 gap-4 xl:grid-cols-[1fr_1fr]">
          <Card className="rounded-lg shadow-none">
            <CardHeader>
              <CardTitle>Polarity Distribution</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {result.distribution.map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-[7rem_1fr_3rem] items-center gap-3 text-sm"
                >
                  <span className="truncate text-muted-foreground">
                    {item.label}
                  </span>
                  <div className="h-2 rounded-full bg-muted">
                    <div
                      className={`${getToneClass(item.tone)} h-2 rounded-full`}
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                  <span className="text-right text-muted-foreground">
                    {item.value}%
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="rounded-lg shadow-none">
            <CardHeader className="items-center">
              <CardTitle>Overall Distribution</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-5">
              <div
                className="grid size-48 place-items-center rounded-full"
                style={{
                  background:
                    "conic-gradient(var(--chart-1) 0 34%, var(--accent-foreground) 34% 68%, var(--muted) 68% 86%, color-mix(in oklch, var(--destructive), transparent 55%) 86% 95%, var(--destructive) 95% 100%)",
                }}
              >
                <div className="grid size-28 place-items-center rounded-full bg-card text-center">
                  <div>
                    <div className="text-3xl font-semibold tracking-normal">
                      68%
                    </div>
                    <div className="text-xs text-muted-foreground">Positive</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-3 text-xs text-muted-foreground">
                {result.distribution.map((item) => (
                  <span key={item.label} className="flex items-center gap-1">
                    <span
                      className={`${getToneClass(item.tone)} size-2 rounded-sm`}
                    />
                    {item.label}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>
      </div>

      <ResultsFooter items={result.footer} />
    </main>
  )
}

function AspectBasedSentimentPage() {
  const result = mockResults.aspectBasedSentiment

  return (
    <main className="flex min-h-[calc(100vh-3rem)] flex-col bg-background">
      <div className="flex flex-1 flex-col gap-4 p-4 lg:p-6">
        <ResultsHeader title="02. Aspect-Based Sentiment" filters={result.filters} />
        <InsightCard title="Aspect-Based Sentiment" insight={result.insight} />

        <Card className="rounded-lg shadow-none">
          <CardHeader>
            <CardTitle>Sentiment by Aspect</CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table className="min-w-[44rem]">
              <TableHeader>
                <TableRow>
                  <TableHead className="w-32">Aspect</TableHead>
                  <TableHead>Sentiment breakdown</TableHead>
                  <TableHead className="w-24">Score</TableHead>
                  <TableHead>Top keywords</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {result.aspects.map((aspect) => (
                  <TableRow key={aspect.aspect}>
                    <TableCell className="font-medium">{aspect.aspect}</TableCell>
                    <TableCell>
                      <div className="flex h-2 min-w-44 overflow-hidden rounded-full bg-muted">
                        <div
                          className="bg-[var(--chart-1)]"
                          style={{ width: `${aspect.positive}%` }}
                        />
                        <div
                          className="bg-muted-foreground/25"
                          style={{ width: `${aspect.neutral}%` }}
                        />
                        <div
                          className="bg-destructive"
                          style={{ width: `${aspect.negative}%` }}
                        />
                      </div>
                    </TableCell>
                    <TableCell>
                      <span
                        className={
                          aspect.score >= 70
                            ? "font-semibold text-[var(--chart-1)]"
                            : aspect.score >= 50
                              ? "font-semibold text-[var(--chart-4)]"
                              : "font-semibold text-destructive"
                        }
                      >
                        {aspect.score}%
                      </span>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {aspect.keywords}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <ResultsFooter items={result.footer} />
    </main>
  )
}

function EmotionDetectionPage() {
  const result = mockResults.emotionDetection

  return (
    <main className="flex min-h-[calc(100vh-3rem)] flex-col bg-background">
      <div className="flex flex-1 flex-col gap-4 p-4 lg:p-6">
        <ResultsHeader title="03. Emotion Detection" filters={result.filters} />
        <InsightCard title="Emotion Detection" insight={result.insight} />

        <section className="grid flex-1 gap-4 xl:grid-cols-[1fr_1fr]">
          <Card className="rounded-lg shadow-none">
            <CardHeader>
              <CardTitle>Emotion Distribution</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {result.emotions.map((emotion) => {
                const style = getEmotionStyle(emotion.tone)

                return (
                  <div
                    key={emotion.label}
                    className="grid grid-cols-[6rem_1fr_3rem] items-center gap-3 text-sm"
                  >
                    <span className="truncate text-muted-foreground">
                      {emotion.label}
                    </span>
                    <div className="h-2 rounded-full bg-muted">
                      <div
                        className={`${style.bar} h-2 rounded-full`}
                        style={{ width: `${emotion.value}%` }}
                      />
                    </div>
                    <span className="text-right text-muted-foreground">
                      {emotion.value}%
                    </span>
                  </div>
                )
              })}
            </CardContent>
          </Card>

          <Card className="rounded-lg shadow-none">
            <CardHeader>
              <CardTitle>Emotion Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {result.emotions.map((emotion) => {
                  const style = getEmotionStyle(emotion.tone)
                  const Icon = style.icon

                  return (
                    <div
                      key={emotion.label}
                      className={`${style.card} flex min-h-28 flex-col items-center justify-center gap-2 rounded-lg p-4 text-center`}
                    >
                      <Icon />
                      <div className="flex flex-col">
                        <span className="font-semibold">{emotion.label}</span>
                        <span className="text-lg font-semibold tracking-normal">
                          {emotion.value}%
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </section>
      </div>

      <ResultsFooter items={result.footer} />
    </main>
  )
}

function IntentClassificationPage() {
  const result = mockResults.intentClassification

  return (
    <main className="flex min-h-[calc(100vh-3rem)] flex-col bg-background">
      <div className="flex flex-1 flex-col gap-4 p-4 lg:p-6">
        <ResultsHeader title="04. Intent Classification" filters={result.filters} />
        <InsightCard title="Intent Classification" insight={result.insight} />

        <section className="grid flex-1 gap-4 xl:grid-cols-[1fr_1fr]">
          <Card className="rounded-lg shadow-none">
            <CardHeader>
              <CardTitle>Intent Distribution</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {result.intents.map((intent) => {
                const style = getIntentStyle(intent.tone)

                return (
                  <div
                    key={intent.label}
                    className="grid grid-cols-[6rem_1fr_3rem] items-center gap-3 text-sm"
                  >
                    <span className="truncate text-muted-foreground">
                      {intent.label}
                    </span>
                    <div className="h-2 rounded-full bg-muted">
                      <div
                        className={`${style.bar} h-2 rounded-full`}
                        style={{ width: `${intent.value}%` }}
                      />
                    </div>
                    <span className="text-right text-muted-foreground">
                      {intent.value}%
                    </span>
                  </div>
                )
              })}
            </CardContent>
          </Card>

          <Card className="rounded-lg shadow-none">
            <CardHeader>
              <CardTitle>Action Summary</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {result.actions.map((action) => {
                const style = getIntentStyle(action.tone)
                const Icon = style.icon

                return (
                  <div
                    key={action.label}
                    className={`${style.card} flex items-center gap-2 rounded-md px-4 py-3 text-sm`}
                  >
                    <Icon />
                    <span className="font-semibold">{action.label}</span>
                    <span className="text-muted-foreground">--</span>
                    <span className="text-muted-foreground">
                      {action.description}
                    </span>
                  </div>
                )
              })}
            </CardContent>
          </Card>
        </section>
      </div>

      <ResultsFooter items={result.footer} />
    </main>
  )
}

function SarcasmDetectionPage() {
  const result = mockResults.sarcasmDetection

  return (
    <main className="flex min-h-[calc(100vh-3rem)] flex-col bg-background">
      <div className="flex flex-1 flex-col gap-4 p-4 lg:p-6">
        <ResultsHeader title="05. Sarcasm Detection" filters={result.filters} />
        <InsightCard title="Sarcasm Detection" insight={result.insight} />

        <Card className="rounded-lg shadow-none">
          <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-3xl font-semibold tracking-normal">
                {result.summary.flagged}
              </span>
              <span className="text-sm text-muted-foreground">
                {result.summary.label}
              </span>
              <span className="text-sm text-muted-foreground">-</span>
              <span className="text-sm text-muted-foreground">
                {result.summary.share}
              </span>
            </div>
            <Button type="button" variant="outline" size="sm">
              Exclude from calculations
            </Button>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {result.examples.map((example) => (
              <div
                key={example.text}
                className="rounded-lg border border-destructive/25 border-l-4 border-l-destructive bg-destructive/5 p-4"
              >
                <p className="text-sm font-medium italic text-foreground">
                  "{example.text}"
                </p>
                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground">
                  <span>Confidence: {example.confidence}%</span>
                  <span>Originally labelled: {example.originalLabel}</span>
                  <span>Corrected: {example.correctedLabel}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <ResultsFooter items={result.footer} />
    </main>
  )
}

function KeywordScoreList({
  title,
  items,
  tone,
}: {
  title: string
  items: Array<{ label: string; score: number }>
  tone: "positive" | "negative"
}) {
  const isPositive = tone === "positive"
  const colorClass = isPositive ? "bg-[var(--chart-1)]" : "bg-destructive"
  const titleClass = isPositive
    ? "text-[var(--chart-1)]"
    : "text-destructive"

  return (
    <Card className="rounded-lg shadow-none">
      <CardHeader>
        <CardTitle className={titleClass}>{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {items.map((item) => (
          <div
            key={item.label}
            className="grid grid-cols-[6rem_1fr_3rem] items-center gap-3 text-sm"
          >
            <span className="truncate rounded-md border bg-background px-3 py-1 text-center text-muted-foreground">
              {item.label}
            </span>
            <div className="h-2 rounded-full bg-muted">
              <div
                className={`${colorClass} h-2 rounded-full`}
                style={{ width: `${item.score * 100}%` }}
              />
            </div>
            <span className="text-right text-muted-foreground">
              {item.score.toFixed(2)}
            </span>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

function KeywordScoringPage() {
  const result = mockResults.keywordScoring

  return (
    <main className="flex min-h-[calc(100vh-3rem)] flex-col bg-background">
      <div className="flex flex-1 flex-col gap-4 p-4 lg:p-6">
        <ResultsHeader title="06. Keyword Scoring" filters={result.filters} />
        <InsightCard title="Keyword Scoring" insight={result.insight} />

        <section className="grid gap-4 xl:grid-cols-[1fr_1fr]">
          <KeywordScoreList
            title="Positive-driving keywords"
            items={result.positiveKeywords}
            tone="positive"
          />
          <KeywordScoreList
            title="Negative-driving keywords"
            items={result.negativeKeywords}
            tone="negative"
          />
        </section>

        <Card className="rounded-lg shadow-none">
          <CardContent className="flex min-h-36 flex-wrap items-center justify-center gap-x-5 gap-y-4 p-8">
            {result.cloud.map((word) => (
              <span
                key={word.label}
                className={
                  word.tone === "positive"
                    ? "font-semibold text-[var(--chart-1)]"
                    : word.tone === "negative"
                      ? "font-semibold text-destructive"
                      : "font-medium text-muted-foreground"
                }
                style={{
                  fontSize:
                    word.weight === 3
                      ? "1.75rem"
                      : word.weight === 2
                        ? "1.35rem"
                        : "1rem",
                }}
              >
                {word.label}
              </span>
            ))}
          </CardContent>
        </Card>
      </div>

      <ResultsFooter items={result.footer} />
    </main>
  )
}

function TopicModelingPage() {
  const result = mockResults.topicModeling

  return (
    <main className="flex min-h-[calc(100vh-3rem)] flex-col bg-background">
      <div className="flex flex-1 flex-col gap-4 p-4 lg:p-6">
        <ResultsHeader title="07. Topic Modelling" filters={result.filters} />
        <InsightCard title="Topic Modelling" insight={result.insight} />

        <section className="grid gap-4 xl:grid-cols-3">
          {result.topics.map((topic) => (
            <Card key={topic.number} className="rounded-lg shadow-none">
              <CardHeader className="gap-1">
                <CardTitle className="text-sm">
                  {topic.number} -- {topic.title}
                </CardTitle>
                <CardDescription>{topic.keywords}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-2">
                <div className="flex h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className="bg-[var(--chart-1)]"
                    style={{ width: `${topic.positive}%` }}
                  />
                  <div className="flex-1 bg-muted-foreground/20" />
                  <div
                    className="bg-destructive"
                    style={{ width: `${topic.negative}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{topic.positive}% pos</span>
                  <span>{topic.negative}% neg</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </section>
      </div>

      <ResultsFooter items={result.footer} />
    </main>
  )
}

function buildTrendPath(values: number[], width: number, height: number) {
  return values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * width
      const y = height - (value / 100) * height
      return `${index === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`
    })
    .join(" ")
}

function TemporalTrendPage() {
  const result = mockResults.temporalTrend
  const chartWidth = 820
  const chartHeight = 180
  const positivePath = buildTrendPath(result.positive, chartWidth, chartHeight)
  const negativePath = buildTrendPath(result.negative, chartWidth, chartHeight)
  const spikeIndex = result.months.indexOf(result.annotation.month)
  const spikeX = (spikeIndex / (result.months.length - 1)) * chartWidth
  const spikeY = chartHeight - (result.negative[spikeIndex] / 100) * chartHeight

  return (
    <main className="flex min-h-[calc(100vh-3rem)] flex-col bg-background">
      <div className="flex flex-1 flex-col gap-4 p-4 lg:p-6">
        <ResultsHeader title="08. Temporal Trend" filters={result.filters} />
        <InsightCard title="Temporal Trend" insight={result.insight} />

        <Card className="rounded-lg shadow-none">
          <CardHeader>
            <CardTitle>Sentiment Over Time</CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <div className="min-w-[52rem]">
              <svg
                viewBox={`0 0 ${chartWidth} ${chartHeight + 62}`}
                className="h-72 w-full"
                role="img"
                aria-label="Positive and negative sentiment trend over time"
              >
                <line
                  x1="0"
                  y1={chartHeight * 0.25}
                  x2={chartWidth}
                  y2={chartHeight * 0.25}
                  stroke="var(--border)"
                />
                <line
                  x1="0"
                  y1={chartHeight * 0.5}
                  x2={chartWidth}
                  y2={chartHeight * 0.5}
                  stroke="var(--border)"
                />
                <line
                  x1="0"
                  y1={chartHeight * 0.75}
                  x2={chartWidth}
                  y2={chartHeight * 0.75}
                  stroke="var(--border)"
                />

                <text x="0" y={chartHeight * 0.25 - 8} className="fill-muted-foreground text-[10px]">
                  High
                </text>
                <text x="0" y={chartHeight * 0.5 - 8} className="fill-muted-foreground text-[10px]">
                  Mid
                </text>
                <text x="0" y={chartHeight * 0.75 - 8} className="fill-muted-foreground text-[10px]">
                  Low
                </text>

                <path
                  d={positivePath}
                  fill="none"
                  stroke="var(--chart-1)"
                  strokeWidth="3"
                />
                <path
                  d={negativePath}
                  fill="none"
                  stroke="var(--destructive)"
                  strokeDasharray="6 5"
                  strokeWidth="3"
                />
                <circle
                  cx={spikeX}
                  cy={spikeY}
                  r="5"
                  fill="var(--destructive)"
                />
                <text
                  x={spikeX - 88}
                  y={spikeY - 12}
                  className="fill-destructive text-[11px] font-semibold"
                >
                  {result.annotation.label}
                </text>

                {result.months.map((month, index) => (
                  <text
                    key={month}
                    x={(index / (result.months.length - 1)) * chartWidth}
                    y={chartHeight + 28}
                    textAnchor={
                      index === 0
                        ? "start"
                        : index === result.months.length - 1
                          ? "end"
                          : "middle"
                    }
                    className="fill-muted-foreground text-[11px]"
                  >
                    {month}
                  </text>
                ))}

                <g transform={`translate(0 ${chartHeight + 56})`}>
                  <line x1="0" y1="0" x2="18" y2="0" stroke="var(--chart-1)" strokeWidth="3" />
                  <text x="26" y="4" className="fill-muted-foreground text-[12px]">
                    Positive
                  </text>
                  <line
                    x1="96"
                    y1="0"
                    x2="114"
                    y2="0"
                    stroke="var(--destructive)"
                    strokeDasharray="6 5"
                    strokeWidth="3"
                  />
                  <text x="122" y="4" className="fill-muted-foreground text-[12px]">
                    Negative
                  </text>
                </g>
              </svg>
            </div>
          </CardContent>
        </Card>
      </div>

      <ResultsFooter items={result.footer} />
    </main>
  )
}

function getConfidenceBarClass(confidence: number) {
  if (confidence < 60) {
    return "bg-destructive"
  }

  return "bg-primary"
}

function getSentimentBadgeVariant(sentiment: string) {
  if (sentiment === "Negative") {
    return "destructive" as const
  }

  return "secondary" as const
}

function ConfidenceScoringPage() {
  const result = mockResults.confidenceScoring

  return (
    <main className="flex min-h-[calc(100vh-3rem)] flex-col bg-background">
      <div className="flex flex-1 flex-col gap-4 p-4 lg:p-6">
        <ResultsHeader title="09. Confidence Scoring" filters={result.filters} />
        <InsightCard title="Confidence Scoring" insight={result.insight} />

        <Card className="rounded-lg shadow-none">
          <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-3">
              {result.summary.map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border bg-background px-4 py-2"
                >
                  <div className="text-2xl font-semibold tracking-normal">
                    {item.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
            <Button type="button" variant="outline" size="sm">
              Show low-confidence only
            </Button>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table className="min-w-[48rem]">
              <TableHeader>
                <TableRow>
                  <TableHead>Entry</TableHead>
                  <TableHead>Sentiment</TableHead>
                  <TableHead>Emotion</TableHead>
                  <TableHead>Intent</TableHead>
                  <TableHead>Confidence</TableHead>
                  <TableHead>Flag</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {result.rows.map((row) => (
                  <TableRow key={row.entry}>
                    <TableCell className="max-w-64 truncate text-muted-foreground">
                      "{row.entry}"
                    </TableCell>
                    <TableCell>
                      <Badge variant={getSentimentBadgeVariant(row.sentiment)}>
                        {row.sentiment}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{row.emotion}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{row.intent}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-16 rounded-full bg-muted">
                          <div
                            className={`${getConfidenceBarClass(row.confidence)} h-1.5 rounded-full`}
                            style={{ width: `${row.confidence}%` }}
                          />
                        </div>
                        <span
                          className={
                            row.confidence < 60
                              ? "font-medium text-destructive"
                              : "text-muted-foreground"
                          }
                        >
                          {row.confidence}%
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {row.flag === "-" ? (
                        <span className="text-muted-foreground">-</span>
                      ) : (
                        <Badge
                          variant={row.flag === "Low" ? "destructive" : "secondary"}
                        >
                          {row.flag}
                        </Badge>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <ResultsFooter items={result.footer} />
    </main>
  )
}

function PlaceholderThemePage() {
  const { themeId } = useParams({ from: "/analysis/$themeId" })
  const theme =
    analysisThemes.find((item) => item.id === themeId) ?? analysisThemes[0]

  return (
    <main className="flex min-h-[calc(100vh-3rem)] flex-col gap-6 bg-background p-6">
      <header className="flex flex-col gap-2">
        <span className="text-sm font-medium text-muted-foreground">
          {theme.number}
        </span>
        <h1 className="text-3xl font-semibold tracking-normal">{theme.title}</h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          {theme.description}
        </p>
      </header>
      <Card className="max-w-3xl rounded-lg shadow-none">
        <CardHeader>
          <CardTitle>Mock result pending</CardTitle>
          <CardDescription>
            Add a section for this theme to `src/data/mock-results.json` when
            the result design is ready.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border bg-muted p-6 text-sm text-muted-foreground">
            This route is already available as its own page.
          </div>
        </CardContent>
      </Card>
    </main>
  )
}

export function AnalysisThemePage() {
  const { themeId } = useParams({ from: "/analysis/$themeId" })

  if (themeId === mockResults.fineGrainedPolarity.themeId) {
    return <FineGrainedPolarityPage />
  }

  if (themeId === mockResults.aspectBasedSentiment.themeId) {
    return <AspectBasedSentimentPage />
  }

  if (themeId === mockResults.emotionDetection.themeId) {
    return <EmotionDetectionPage />
  }

  if (themeId === mockResults.intentClassification.themeId) {
    return <IntentClassificationPage />
  }

  if (themeId === mockResults.sarcasmDetection.themeId) {
    return <SarcasmDetectionPage />
  }

  if (themeId === mockResults.keywordScoring.themeId) {
    return <KeywordScoringPage />
  }

  if (themeId === mockResults.topicModeling.themeId) {
    return <TopicModelingPage />
  }

  if (themeId === mockResults.temporalTrend.themeId) {
    return <TemporalTrendPage />
  }

  if (themeId === mockResults.confidenceScoring.themeId) {
    return <ConfidenceScoringPage />
  }

  return <PlaceholderThemePage />
}
