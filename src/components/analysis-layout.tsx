import { Link, Outlet, useRouterState } from "@tanstack/react-router"
import {
  BadgeCheck,
  Flame,
  Folder,
  KeyRound,
  Pill,
  Smile,
  Sparkles,
  Target,
  TrendingUp,
  type LucideIcon,
} from "lucide-react"

import analysisThemes from "@/data/analysis-themes.json"
import mockResults from "@/data/mock-results.json"
import { Button } from "@/components/ui/button"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"

type AnalysisTheme = (typeof analysisThemes)[number]

const iconMap: Record<AnalysisTheme["icon"], LucideIcon> = {
  badge: BadgeCheck,
  flame: Flame,
  folder: Folder,
  key: KeyRound,
  pill: Pill,
  smile: Smile,
  sparkles: Sparkles,
  target: Target,
  trend: TrendingUp,
}

const iconToneMap: Record<AnalysisTheme["icon"], string> = {
  badge: "bg-accent text-accent-foreground",
  flame: "bg-secondary text-secondary-foreground",
  folder: "bg-muted text-muted-foreground",
  key: "bg-destructive/10 text-destructive",
  pill: "bg-secondary text-secondary-foreground",
  smile: "bg-accent text-accent-foreground",
  sparkles: "bg-secondary text-secondary-foreground",
  target: "bg-secondary text-secondary-foreground",
  trend: "bg-accent text-accent-foreground",
}

export function AnalysisLayout() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const dataset = mockResults.dataset

  return (
    <div className="min-h-screen bg-muted">
      <header className="flex h-12 items-center border-b bg-card px-4">
        <div className="flex w-56 shrink-0 items-center">
          <span className="text-base font-semibold">SentiScan</span>
        </div>
        <div className="hidden min-w-0 flex-1 justify-center gap-2 text-xs text-muted-foreground md:flex">
          <span className="truncate">{dataset.fileName}</span>
          <span aria-hidden="true">-</span>
          <span>{dataset.entries.toLocaleString()} entries</span>
          <span aria-hidden="true">-</span>
          <span>{dataset.runtime}</span>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Button type="button" variant="outline" size="sm">
            Export CSV
          </Button>
          <Button type="button" size="sm">
            Export PDF
          </Button>
        </div>
      </header>

      <SidebarProvider className="min-h-[calc(100vh-3rem)]">
        <Sidebar
          className="min-h-[calc(100vh-3rem)] border-r bg-sidebar"
          collapsible="none"
        >
          <SidebarContent className="min-h-[calc(100vh-3rem)] bg-sidebar">
            <SidebarGroup>
              <SidebarGroupLabel className="px-2 text-xs font-semibold uppercase tracking-normal text-muted-foreground">
                Analysis Themes
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {analysisThemes.map((theme) => {
                    const Icon = iconMap[theme.icon]
                    const href = `/analysis/${theme.id}`
                    const isActive = pathname === href

                    return (
                      <SidebarMenuItem key={theme.id}>
                        <SidebarMenuButton
                          asChild
                          isActive={isActive}
                          className="h-14 rounded-lg p-2 data-[active=true]:bg-primary data-[active=true]:text-primary-foreground"
                        >
                          <Link
                            to="/analysis/$themeId"
                            params={{ themeId: theme.id }}
                          >
                            <span
                              className={cn(
                                "flex size-8 shrink-0 items-center justify-center rounded-md",
                                isActive
                                  ? "bg-primary-foreground/10 text-primary-foreground"
                                  : iconToneMap[theme.icon],
                              )}
                            >
                              <Icon />
                            </span>
                            <span className="grid min-w-0 flex-1 gap-0.5">
                              <span
                                className={cn(
                                  "text-xs leading-none",
                                  isActive
                                    ? "text-primary-foreground/70"
                                    : "text-muted-foreground",
                                )}
                              >
                                {theme.number}
                              </span>
                              <span className="truncate text-sm font-medium">
                                {theme.title}
                              </span>
                            </span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    )
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <SidebarInset className="bg-background">
          <Outlet />
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}

export { analysisThemes }
