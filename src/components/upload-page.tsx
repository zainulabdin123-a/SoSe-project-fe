import { useId, useMemo, useRef, useState } from "react"
import { Link } from "@tanstack/react-router"
import { ArrowRight, Check, FileText, Upload } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

const dimensions = [
  "01. Fine-grained polarity",
  "02. Aspect-based sentiment",
  "03. Emotion detection",
  "04. Intent classification",
  "05. Sarcasm detection",
  "06. High-value keyword scoring",
  "07. Topic modeling",
  "08. Temporal trend",
  "09. Confidence scoring",
]

function StepIndicator() {
  return (
    <div className="grid gap-3 sm:grid-cols-[auto_1fr_auto_1fr_auto] sm:items-center">
      {["Upload Document", "Configure", "Run Analysis"].map((label, index) => {
        const isActive = index === 0

        return (
          <div key={label} className="contents">
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "flex size-5 items-center justify-center rounded-full border text-xs font-semibold",
                  isActive
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground",
                )}
              >
                {index + 1}
              </span>
              <span
                className={cn(
                  "text-xs font-medium",
                  isActive ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {label}
              </span>
            </div>
            {index < 2 ? (
              <Separator className="hidden sm:block" decorative />
            ) : null}
          </div>
        )
      })}
    </div>
  )
}

export function UploadPage() {
  const fileInputId = useId()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [fileError, setFileError] = useState("")

  const selectedFileLabel = useMemo(() => {
    if (!file) {
      return ".csv only | Max 50MB"
    }

    return `${file.name} | ${(file.size / 1024 / 1024).toFixed(2)}MB`
  }, [file])

  function handleFileChange(nextFile?: File) {
    if (!nextFile) {
      setFile(null)
      setFileError("")
      return
    }

    const isCsv =
      nextFile.type === "text/csv" || nextFile.name.toLowerCase().endsWith(".csv")

    if (!isCsv) {
      setFile(null)
      setFileError("Upload a CSV file to continue.")
      if (fileInputRef.current) {
        fileInputRef.current.value = ""
      }
      return
    }

    setFile(nextFile)
    setFileError("")
  }

  return (
    <div className="min-h-screen bg-muted text-foreground">
      <nav className="border-b bg-card">
        <div className="mx-auto flex h-14 max-w-6xl items-center px-4 sm:px-6 lg:px-8">
          <span className="text-base font-semibold">SentiScan</span>
        </div>
      </nav>

      <main className="px-4 py-6 sm:px-6 lg:px-8">
        <Card className="mx-auto max-w-6xl rounded-lg shadow-sm">
          <CardContent className="flex flex-col gap-6 p-5 sm:p-7">
          <header className="flex flex-col gap-1">
            <h1 className="text-2xl font-semibold tracking-normal">
              Upload & Configure
            </h1>
            <p className="text-sm text-muted-foreground">
              Upload any text dataset. No programming knowledge required.
            </p>
          </header>

          <StepIndicator />

          <Field data-invalid={Boolean(fileError)}>
            <FieldLabel htmlFor={fileInputId} className="sr-only">
              Upload CSV document
            </FieldLabel>
            <label
              htmlFor={fileInputId}
              className={cn(
                "flex min-h-48 cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border border-dashed bg-background px-6 text-center transition-colors hover:bg-accent",
                fileError ? "border-destructive" : "border-border",
              )}
            >
              <Input
                ref={fileInputRef}
                id={fileInputId}
                type="file"
                accept=".csv,text/csv"
                className="sr-only"
                aria-invalid={Boolean(fileError)}
                onChange={(event) => handleFileChange(event.target.files?.[0])}
              />
              <div className="flex size-8 items-center justify-center rounded-full bg-muted text-muted-foreground">
                {file ? <FileText /> : <Upload />}
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-sm font-semibold">
                  {file ? "CSV file ready" : "Upload your document"}
                </span>
                <span className="text-xs text-muted-foreground">
                  {selectedFileLabel}
                </span>
              </div>
              <Button type="button" variant="outline" size="sm">
                Browse Files
              </Button>
            </label>
            {fileError ? (
              <FieldDescription className="text-destructive">
                {fileError}
              </FieldDescription>
            ) : null}
          </Field>

          <div className="grid gap-4 lg:grid-cols-2">
            <Card className="rounded-lg shadow-none">
              <CardHeader>
                <CardTitle className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">
                  Dataset Configuration
                </CardTitle>
                <CardDescription>
                  Match the analysis to your source columns.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FieldGroup>
                  <Field>
                    <FieldLabel>Which column contains the text?</FieldLabel>
                    <Select defaultValue="review_text">
                      <SelectTrigger>
                        <SelectValue placeholder="Select text column" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="review_text">review_text</SelectItem>
                          <SelectItem value="comment">comment</SelectItem>
                          <SelectItem value="message">message</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </Field>

                  <Field orientation="horizontal">
                    <Checkbox id="timestamps" defaultChecked />
                    <FieldContent>
                      <FieldLabel htmlFor="timestamps">
                        Does your dataset include timestamps?
                      </FieldLabel>
                      <FieldDescription>
                        Enables temporal trend analysis.
                      </FieldDescription>
                    </FieldContent>
                  </Field>

                  <Field>
                    <FieldLabel>Timestamp column</FieldLabel>
                    <Select defaultValue="created_at">
                      <SelectTrigger>
                        <SelectValue placeholder="Select timestamp column" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="created_at">created_at</SelectItem>
                          <SelectItem value="updated_at">updated_at</SelectItem>
                          <SelectItem value="submitted_at">submitted_at</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </Field>
                </FieldGroup>
              </CardContent>
            </Card>

            <Card className="rounded-lg shadow-none">
              <CardHeader>
                <CardTitle className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">
                  Analysis Dimensions
                </CardTitle>
                <CardDescription>
                  Choose the sentiment signals to calculate.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FieldSet>
                  <FieldLegend className="sr-only">Analysis dimensions</FieldLegend>
                  <FieldGroup>
                    {dimensions.map((dimension) => (
                      <Field
                        key={dimension}
                        orientation="horizontal"
                        className="gap-2"
                      >
                        <Checkbox id={dimension} defaultChecked />
                        <FieldLabel
                          htmlFor={dimension}
                          className="text-sm font-normal"
                        >
                          {dimension}
                        </FieldLabel>
                      </Field>
                    ))}
                  </FieldGroup>
                </FieldSet>
              </CardContent>
            </Card>
          </div>
          </CardContent>
          <CardFooter className="flex justify-end gap-2 border-t">
            <Button type="button" variant="outline">
              Cancel
            </Button>
            <Button type="button" disabled={!file} asChild={Boolean(file)}>
              {file ? (
                <Link
                  to="/analysis/$themeId"
                  params={{ themeId: "fine-grained-polarity" }}
                >
                  Run Analysis
                  <Check data-icon="inline-end" />
                </Link>
              ) : (
                <>
                  Run Analysis
                  <ArrowRight data-icon="inline-end" />
                </>
              )}
            </Button>
          </CardFooter>
        </Card>
      </main>
    </div>
  )
}
