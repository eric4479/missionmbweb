import { type Express } from "express";
import { type Server } from "http";
import path from "path";
import { createServer as createViteServer, type ViteDevServer } from "vite";

export const log = (msg: string) => console.log(`[VITE] ${msg}`);

export async function setupVite(app: Express, server: Server): Promise<ViteDevServer> {
  const vite = await createViteServer({
    server: { middlewareMode: true, hmr: { server } },
    appType: "spa",
    logLevel: "info",
  });

  app.use(vite.middlewares);

  return vite;
}

export function serveStatic(app: Express) {
  const clientPath = path.resolve(process.cwd(), "dist");
  app.use(require("serve-static")(clientPath));
}