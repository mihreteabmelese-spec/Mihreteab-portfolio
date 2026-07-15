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

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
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
      { title: "Mihreteab Melese | Full-Stack Web Developer & Product Designer" },
      {
        name: "description",
        content:
          "Building premium websites, modern digital products, and high-performance web experiences with React, TypeScript, Tailwind CSS, and Cloudflare.",
      },
      { name: "author", content: "Mihreteab Melese" },
      { name: "theme-color", content: "#0a0a0a" },
      // Mobile Web App Capable (iOS / Android)
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      { name: "apple-mobile-web-app-title", content: "MM Portfolio" },
      { name: "mobile-web-app-capable", content: "yes" },
      // Microsoft Tile Colors
      { name: "msapplication-TileColor", content: "#0a0a0a" },
      { name: "msapplication-navbutton-color", content: "#0a0a0a" },
      // Open Graph Metadata
      { property: "og:site_name", content: "Mihreteab Melese Portfolio" },
      {
        property: "og:title",
        content: "Mihreteab Melese | Full-Stack Web Developer & Product Designer",
      },
      {
        property: "og:description",
        content:
          "Building premium websites, modern digital products, and high-performance web experiences with React, TypeScript, Tailwind CSS, and Cloudflare.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:url",
        content: "https://ais-pre-5gr6hf4e4iko7s42mjuuey-184939359158.europe-west2.run.app/",
      },
      { property: "og:locale", content: "en_US" },
      {
        property: "og:image",
        content: "/og-preview.jpg",
      },
      // Twitter Card Metadata
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Mihreteab Melese | Full-Stack Web Developer & Product Designer",
      },
      {
        name: "twitter:description",
        content:
          "Building premium websites, modern digital products, and high-performance web experiences with React, TypeScript, Tailwind CSS, and Cloudflare.",
      },
      {
        name: "twitter:image",
        content: "/og-preview.jpg",
      },
      { name: "twitter:creator", content: "@Mihreteabmelese" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Instrument+Serif:ital@0;1&display=swap",
      },
      {
        rel: "canonical",
        href: "https://ais-pre-5gr6hf4e4iko7s42mjuuey-184939359158.europe-west2.run.app/",
      },
      {
        rel: "icon",
        type: "image/x-icon",
        href: "/favicon.ico",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "32x32",
        href: "/favicon-32x32.png",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "16x16",
        href: "/favicon-16x16.png",
      },
      {
        rel: "apple-touch-icon",
        sizes: "180x180",
        href: "/apple-touch-icon.png",
      },
      {
        rel: "manifest",
        href: "/manifest.json",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const jsonLdPerson = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Mihreteab Melese",
    url: "https://ais-pre-5gr6hf4e4iko7s42mjuuey-184939359158.europe-west2.run.app/",
    image:
      "https://ais-pre-5gr6hf4e4iko7s42mjuuey-184939359158.europe-west2.run.app/og-preview.jpg",
    jobTitle: "Full-Stack Web Developer & Product Designer",
    sameAs: [
      "https://github.com/",
      "https://linkedin.com/",
      "https://t.me/Mihreteabmelese",
      "https://t.me/Horizon_web",
    ],
    knowsAbout: [
      "Web Development",
      "React",
      "TypeScript",
      "Node.js",
      "Tailwind CSS",
      "Cloudflare",
      "Full-Stack Engineering",
      "Product Design",
    ],
  };

  const jsonLdWebSite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Mihreteab Melese Portfolio",
    url: "https://ais-pre-5gr6hf4e4iko7s42mjuuey-184939359158.europe-west2.run.app/",
    description:
      "Building premium websites, modern digital products, and high-performance web experiences with React, TypeScript, Tailwind CSS, and Cloudflare.",
  };

  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPerson) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebSite) }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

import { PremiumLayout } from "../components/PremiumLayout";

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    if (typeof window === "undefined") return;

    // 1. Disable browser's automatic scroll restoration to prevent jumping back
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    // 2. Detect if this is a page reload / refresh
    const navigationEntries = window.performance?.getEntriesByType?.("navigation");
    const isReload =
      navigationEntries && navigationEntries[0]
        ? (navigationEntries[0] as PerformanceNavigationTiming).type === "reload"
        : window.performance?.navigation?.type === 1;

    // 3. If it's a reload or if there is no hash, ensure we are at the top and clear hash
    if (isReload || !window.location.hash) {
      // Clear hash from URL immediately so browser doesn't try to auto-scroll
      if (window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }

      // Force scroll to top instantly without smooth behavior to avoid transitions on load
      const originalScrollBehavior = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = "auto";
      window.scrollTo(0, 0);

      // Keep scroll at top for a brief moment to counteract any late-loading layouts or animations
      const scrollTimeout = setTimeout(() => {
        window.scrollTo(0, 0);
        document.documentElement.style.scrollBehavior = originalScrollBehavior || "smooth";
      }, 50);

      return () => clearTimeout(scrollTimeout);
    } else {
      // 4. This is an intentional deep link navigation (e.g. direct click or typed deep link), NOT a reload
      const hash = window.location.hash;
      const id = hash.replace("#", "");
      const element = document.getElementById(id);

      if (element) {
        // Scroll smoothly to the target element after components are fully rendered
        const scrollTimeout = setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 150);
        return () => clearTimeout(scrollTimeout);
      }
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <PremiumLayout />
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
