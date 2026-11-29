const fs = require('fs');
const p = 'src/ruis/render/directx/context.cpp';
let s = fs.readFileSync(p, 'utf8');
const old = `\tfprintf(stderr, "get_or_create_pipeline: building pipeline\n");`;
const newLine = `\tfprintf(stderr, "get_or_create_pipeline: building pipeline shader_kind=%d textured=%d a1=%d topology=%s\n", (int)kind, (int)textured, (int)shader_has_a1(kind), to_topology_name(topology));`;
if (!s.includes(old)) { console.error('not found'); process.exit(1); }
s = s.replace(old, newLine);
fs.writeFileSync(p, s);
console.log('OK');
