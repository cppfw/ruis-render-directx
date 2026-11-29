const fs = require('fs');
const p = 'src/ruis/render/directx/context.cpp';
let s = fs.readFileSync(p, 'utf8');
// force the first pipeline to use the color (position-only) shaders:
const marker = 'const auto pso = this->build_pipeline(key, shader_has_a1(kind), vertex_hlsl, fragment_hlsl);';
if (!s.includes(marker)) { console.error('not found'); process.exit(1); }
s = s.replace(marker, `// TEMPORARY: force the position-only color shaders
	const auto pso = this->build_pipeline(key, false, hlsl_shader_color_vertex, hlsl_shader_color_fragment);`);
fs.writeFileSync(p, s);
console.log('OK');
