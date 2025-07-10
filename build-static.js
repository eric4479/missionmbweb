// Build script for static deployment
import { build } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function buildStatic() {
  try {
    console.log('Building static site...');
    
    await build({
      root: path.resolve(__dirname, 'client'),
      build: {
        outDir: path.resolve(__dirname, 'dist'),
        emptyOutDir: true,
      },
      resolve: {
        alias: {
          "@": path.resolve(__dirname, "client", "src"),
          "@assets": path.resolve(__dirname, "attached_assets"),
        },
      },
    });
    
    console.log('Static build completed successfully!');
    console.log('Files are in the ./dist directory');
  } catch (error) {
    console.error('Build failed:', error);
    process.exit(1);
  }
}

buildStatic();