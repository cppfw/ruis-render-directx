const fs = require('fs');
const p = 'src/ruis/render/directx/context.cpp';
let s = fs.readFileSync(p, 'utf8');
const start = s.indexOf('\tconst auto pipeline_desc = D3D12_GRAPHICS_PIPELINE_STATE_DESC{');
const end = s.indexOf('\t};\n\n\tfprintf(stderr, "build_pipeline: pre-create-call');
if (start < 0 || end < 0) { console.error('markers not found'); process.exit(1); }
const minimal = `\t// TEMPORARY MINIMAL DESC (vkd3d-style)
\tD3D12_GRAPHICS_PIPELINE_STATE_DESC pipeline_desc{};
\tpipeline_desc.pRootSignature = this->root_signature;
\tpipeline_desc.VS = D3D12_SHADER_BYTECODE{vs_blob->GetBufferPointer(), UINT(vs_blob->GetBufferSize())};
\tpipeline_desc.PS = D3D12_SHADER_BYTECODE{fs_blob->GetBufferPointer(), UINT(fs_blob->GetBufferSize())};
\tpipeline_desc.StreamOutput.RasterizedStream = 0;
\tpipeline_desc.BlendState.RenderTarget[0].RenderTargetWriteMask = D3D12_COLOR_WRITE_ENABLE_ALL;
\tpipeline_desc.RasterizerState.FillMode = D3D12_FILL_MODE_SOLID;
\tpipeline_desc.RasterizerState.CullMode = D3D12_CULL_MODE_BACK;
\tpipeline_desc.SampleMask = 0xFFFFFFFF;
\tpipeline_desc.PrimitiveTopologyType = D3D12_PRIMITIVE_TOPOLOGY_TYPE_TRIANGLE;
\tpipeline_desc.NumRenderTargets = 1;
\tpipeline_desc.RTVFormats[0] = static_cast<DXGI_FORMAT>(key.rtv_format);
\tpipeline_desc.SampleDesc.Count = 1;
\tpipeline_desc.InputLayout = input_layout;
`;
s = s.slice(0, start) + minimal + s.slice(end + 4);
fs.writeFileSync(p, s);
console.log('OK');
