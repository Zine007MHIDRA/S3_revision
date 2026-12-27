// Dumps the « Méthodes » cards as JSON for scripts/verify_methods_code.py.
// Run: npx vite-node scripts/dump_methods.ts > scripts/.methods_dump.json
import { modules } from '../src/content/registry'

process.stdout.write(JSON.stringify(modules.flatMap((m) => m.methods ?? [])))
