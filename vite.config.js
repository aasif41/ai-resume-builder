import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  // Expose both VITE_ and GEMINI_ prefixed env variables to client-side code
  envPrefix: ['VITE_', 'GEMINI_'],
});
