const fs = require('fs');
const buf = fs.readFileSync(process.argv[2]);
const numChunks = buf.readUInt32LE(28);
const chunkOffsets = [];
for (let i = 0; i < numChunks; i++) chunkOffsets.push(buf.readUInt32LE(32 + i * 4));
const SVNAME_MAP = {
	0: 'UNDEFINED', 1: 'POSITION', 2: 'CLIP_DISTANCE', 3: 'CULL_DISTANCE',
	4: 'RENDER_TARGET_ARRAY_INDEX', 5: 'VIEWPORT_ARRAY_INDEX', 6: 'VERTEX_ID',
	7: 'PRIMITIVE_ID', 8: 'INSTANCE_ID', 9: 'IS_FRONT_FACE', 10: 'SAMPLE_INDEX',
	64: 'TARGET', 65: 'DEPTH', 66: 'COVERAGE', 67: 'DEPTH_GREATER_EQUAL', 68: 'DEPTH_LESS_EQUAL',
	69: 'STENCIL_REF', 70: 'INNER_COVERAGE'
};
for (let i = 0; i < numChunks; i++) {
	const off = chunkOffsets[i];
	const chFourcc = buf.toString('ascii', off, off + 4);
	const partLength = buf.readUInt32LE(off + 4);
	console.log(`\nchunk ${chFourcc} (partLength=${partLength})`);
	if (!/^(ISGN|OSGN|ISG1|OSG1|PSG1)$/.test(chFourcc)) continue;
	const contentsOffset = off + 8;
	const contents = buf.slice(contentsOffset, contentsOffset + partLength);
	const numElems = contents.readUInt32LE(0);
	const unknown = contents.readUInt32LE(4);
	console.log(`  numElems=${numElems} unknown=${unknown}`);
	const isV1 = chFourcc.endsWith('1');
	const elemSize = isV1 ? 32 : 20;
	// ISGN/OSGN: elements are packed at offset 8, 20 bytes each
	for (let e = 0; e < numElems; e++) {
		const elemStart = 8 + e * elemSize;
		const stream = isV1 ? contents.readUInt32LE(elemStart) : null;
		const base = isV1 ? elemStart + 4 : elemStart;
		const nameOffset = contents.readUInt32LE(base + 0);
		const semanticIdx = contents.readUInt32LE(base + 4);
		const systemType = contents.readUInt32LE(base + 8);
		const componentType = contents.readUInt32LE(base + 12);
		const registerNum = contents.readUInt32LE(base + 16);
		const mask = contents.readUInt8(base + 20);
		const rwMask = contents.readUInt8(base + 21);
		const name = contents.toString('ascii', nameOffset, nameOffset + 64).split('\0')[0];
		console.log(`  elem[${e}] name='${name}' semanticIdx=${semanticIdx} systemType=${systemType} (${SVNAME_MAP[systemType] || '?'}) componentType=${componentType} registerNum=${registerNum} mask=0x${mask.toString(16)} rwMask=0x${rwMask.toString(16)} stream=${stream}`);
	}
}
