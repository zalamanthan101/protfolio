import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import "../styles.css";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { ThemeProvider } from "../lib/theme";
import { FloatingSentinelBot } from "../components/FloatingSentinelBot";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-display font-bold">404</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This page drifted off the grid.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full border border-accent px-6 py-2 text-sm font-medium text-accent transition hover:bg-accent-soft"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold">Something broke</h1>
        <p className="mt-2 text-sm text-muted-foreground">Try again or head home.</p>
        <div className="mt-6 flex justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="rounded-full border border-accent px-6 py-2 text-sm text-accent"
          >
            Retry
          </button>
          <a href="/" className="rounded-full border border-border px-6 py-2 text-sm">Home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "google-site-verification", content: "q3EIuD5hbuzGaoTkQIKvzj4ZnUeQy4go05Ufu_09-6U" },
      { title: "Manthan Makwana — AI Developer | MSc.IT Student" },
      {
        name: "description",
        content:
          "Portfolio of Manthan Makwana — Final Year MSc.IT student and AI Developer from LJ University, Ahmedabad, specializing in multi-model AI systems, RAG pipelines, intelligent agents, and full-stack AI applications.",
      },
      {
        name: "keywords",
        content:
          "Makwana Manthan, Manthan Makwana portfolio, AI Developer Ahmedabad, Full-Stack Developer, LJ University, Python, FastAPI, Flask, AI Spider Drone",
      },
      { property: "og:title", content: "Manthan Makwana — AI Developer & Multi-Agent Systems" },
      {
        property: "og:description",
        content: "Building production-ready AI applications, RAG pipelines, multi-model coding assistants, and intelligent agents.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "apple-touch-icon", href: "/mm-logo.svg" },

  { rel: "stylesheet", href: appCss },

  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
  },
],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark" data-accent="green" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <Outlet />
        <FloatingSentinelBot />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
