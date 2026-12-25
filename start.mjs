// Starts the Green Room off Vercel (Dockerfile). Settings are read here, not by
// Docker, because Docker rewrites values that contain a `$`. A variable that is
// already set wins over the file.
import { existsSync } from 'node:fs'

if (existsSync('/run/secrets/site_env')) process.loadEnvFile('/run/secrets/site_env')
await import('./server.js')
