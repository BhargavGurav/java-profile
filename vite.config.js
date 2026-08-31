import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Set `base` to your GitHub repo name: e.g. '/your-repo-name/'
// For a username.github.io repo, set base to '/'
export default defineConfig({
  plugins: [react()],
  base: '/java-profile/',
})
