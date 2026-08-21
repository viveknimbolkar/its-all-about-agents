import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { exec } from "child_process";
import path from "path";

function watchAgentReadmes(): Plugin {
  return {
    name: "watch-agent-readmes",
    configureServer(server) {
      server.watcher.add(path.resolve(import.meta.dirname, "../*-agents/**/README.md"));
      server.watcher.add(path.resolve(import.meta.dirname, "../multi-agent-systems/**/README.md"));
      server.watcher.on("change", (file) => {
        if (file.endsWith("README.md")) {
          exec("npx tsx ../scripts/generate-agent-index.ts", { cwd: import.meta.dirname }, () => {
            server.ws.send({ type: "full-reload" });
          });
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), watchAgentReadmes()],
  base: "/its-all-about-agents/",
  build: {
    outDir: "dist",
    sourcemap: false,
  },
  resolve: {
    alias: {
      "@": "/src",
    },
  },
});
