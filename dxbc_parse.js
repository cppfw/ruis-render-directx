const fs = require('fs');
const path = process.argv[2];
const buf = fs.readFileSync(path);
let off = 0;
const sig = buf.toString('ascii', off, off + 4);
console.log('signature:', sig);
off = 4;
const hdrSize = buf.readUInt32LE(off);
off = 8; // skip len + version fields (this is just the header start)
// Actually: after 4-byte signature: uint32 version, uint32 headerLength? no --
// format: "DXBC" (4) then uint32 headerSize?  Let's just scan for chunks.
console.log('trying to locate chunks at offset 8...');
// chunk format: uint32 FourCC, uint32 size, uint32 offset (relative), then data
let p = 8;
const fourccs = {
	'ISGN': 'input signature (legacy)',
	'OSGN': 'output signature (legacy)',
	'ISG1': 'input signature v1',
	'OSG1': 'output signature v1',
	'RDEF': 'resource descriptor info',
	'TEMD': 'temp descriptor',
};
const seen = new Set();
while (p + 12 <= buf.length) {
	const fourcc = buf.toString('ascii', p, p + 4);
	if (!/^[A-Z0-9_]{4}$/.test(fourcc)) break;
	const size = buf.readUInt32LE(p + 4);
	const fileOffset = buf.readUInt32LE(p + 8);
	console.log(`chunk ${fourcc} (${fourccs[fourcc] || '?'}) size=${size} fileOffset=${fileOffset} seen=${seen.has(fourcc)}`);
	// try to print the input/output signatures
	if (fourcc === 'ISGN' || fourcc === 'OSGN' || fourcc === 'ISG1' || fourcc === 'OSG1') {
		const chunkData = buf.slice(8 + fileOffset, 8 + fileOffset + size);
		console.log('  raw first 80 bytes:', [...chunkData.slice(0, 80)].map(b => b.toString(16).padStart(2, '0')).join(' '));
	}
	p += 12;
	if (seen.has(fourcc) && fourcc !== 'ISGN' && fourcc !== 'OSGN') break;
	seen.add(fourcc);
}
