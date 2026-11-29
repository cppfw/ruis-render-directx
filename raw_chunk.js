const fs = require('fs');
const buf = fs.readFileSync(process.argv[2]);
const numChunks = buf.readUInt32LE(28);
const chunkOffsets = [];
for (let i = 0; i < numChunks; i++) chunkOffsets.push(buf.readUInt32LE(32 + i * 4));
const chFourcc = buf.toString('ascii', chunkOffsets[1] || 0, chunkOffsets[1] + 4); // ISGN
// let's just dump all chunks
for (let i = 0; i < numChunks; i++) {
	const off = chunkOffsets[i];
	const fourcc = buf.toString('ascii', off, off + 4);
	const partLength = buf.readUInt32LE(off + 4);
	const contents = buf.slice(off + 8, off + 8 + partLength);
	console.log(`\n=== chunk ${fourcc} partLength=${partLength} at offset ${off}`);
	console.log('   raw:', [...contents].map(b => b.toString(16).padStart(2, '0')).join(' '));
}
