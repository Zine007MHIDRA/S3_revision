// Dumps questions as JSON so scripts/verify_c.py can compile and cross-check them.
// Run: npx vite-node scripts/dump_code.ts > scripts/.code_dump.json
import { modules } from '../src/content/registry'

const out = modules.flatMap((m) =>
  m.questions.map((q) => ({
    module: m.id,
    id: q.id,
    type: q.type,
    language: q.type === 'code' ? q.language : undefined,
    code: q.type === 'code' ? q.code : undefined,
    blanks: q.type === 'code' ? q.blanks : undefined,
    answer: q.type === 'qcm' ? q.answer : q.type === 'math' ? q.answer : undefined,
    choices: q.type === 'qcm' ? q.choices : undefined,
    prompt: q.type === 'open' ? q.prompt : undefined,
    context: q.context,
    solution: q.type === 'open' ? q.solution : undefined,
  })),
)
process.stdout.write(JSON.stringify(out))
