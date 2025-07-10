// Simple static development server
import express from 'express';
import { createServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startStaticServer() {
  const app = express();
  const port = 5000;

  try {
    // Create Vite server in middleware mode
    const vite = await createServer({
      root: path.resolve(__dirname, 'client'),
      server: { middlewareMode: true },
      resolve: {
        alias: {
          "@": path.resolve(__dirname, "client", "src"),
          "@assets": path.resolve(__dirname, "attached_assets"),
        },
      },
    });

    // Use vite's connect instance as middleware
    app.use(vite.ssrFixStacktrace);
    app.use(vite.middlewares);

    app.listen(port, '0.0.0.0', () => {
      console.log(`Development server running on port ${port}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startStaticServer();