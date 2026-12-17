// Dumps every code-completion question as JSON so scripts/verify_c.py can compile them.
// Run: npx vite-node scripts/dump_code.ts > scripts/.code_dump.json
import { modules } from '../src/content/registry'

const out = modules.flatMap((m) =>
  m.questions
    .filter((q) => q.type === 'code')
    .map((q) => (q.type === 'code' ? { module: m.id, id: q.id, language: q.language, code: q.code, blanks: q.blanks } : null)),
)
process.stdout.write(JSON.stringify(out))
