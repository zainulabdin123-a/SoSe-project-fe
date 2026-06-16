import {
  Navigate,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router"

import App from "./App"
import { AnalysisLayout } from "./components/analysis-layout"
import { AnalysisThemePage } from "./components/analysis-theme-page"
import { UploadPage } from "./components/upload-page"

const rootRoute = createRootRoute()

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: App,
})

const uploadRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/upload",
  component: UploadPage,
})

const analysisRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/analysis",
  component: AnalysisLayout,
})

const analysisIndexRoute = createRoute({
  getParentRoute: () => analysisRoute,
  path: "/",
  component: () => (
    <Navigate to="/analysis/$themeId" params={{ themeId: "fine-grained-polarity" }} />
  ),
})

const analysisThemeRoute = createRoute({
  getParentRoute: () => analysisRoute,
  path: "$themeId",
  component: AnalysisThemePage,
})

const routeTree = rootRoute.addChildren([
  indexRoute,
  uploadRoute,
  analysisRoute.addChildren([analysisIndexRoute, analysisThemeRoute]),
])

export const router = createRouter({ routeTree })

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router
  }
}
