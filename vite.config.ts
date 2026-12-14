import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import netlify from "@netlify/vite-plugin-tanstack-start";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function devStylesMimeFix(): Plugin {
  return {
    name: "dev-styles-mime-fix",
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url) {
          const [pathname, search = ""] = req.url.split("?");
          const dest = req.headers["sec-fetch-dest"];
          const accept = req.headers.accept || "";
          const isStylesheetRequest =
            pathname === "/src/styles.css" &&
            dest !== "script" &&
            (dest === "style" || accept.includes("text/css")) &&
            !search.includes("url") &&
            !search.includes("direct") &&
            !search.includes("import") &&
            !search.includes("inline") &&
            !search.includes("html-proxy");
          if (isStylesheetRequest) {
            req.url = search ? `${pathname}?${search}&direct` : `${pathname}?direct`;
          }
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [
    devStylesMimeFix(),
    tailwindcss(),
    tanstackStart({
      server: { entry: "server" },
      importProtection: {
        behavior: "error",
        client: {
          files: ["**/server/**"],
          specifiers: ["server-only"],
        },
      },
    }),
    react(),
    netlify({
      dev: {
        edgeFunctions: { enabled: false },
      },
    }),
  ],
  resolve: {
    tsconfigPaths: true,
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "@tanstack/react-query",
      "@tanstack/query-core",
    ],
  },
  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "react-dom/client",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
    ],
    ignoreOutdatedRequests: true,
  },
  server: {
    host: true,
    port: 8080,
  },
});
