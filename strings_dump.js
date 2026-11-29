const fs = require('fs');
const buf = fs.readFileSync(process.argv[2]);
const numChunks = buf.readUInt32LE(28);
for (let i = 0; i < numChunks; i++) {
	const off = buf.readUInt32LE(32 + i * 4);
	const fourcc = buf.toString('ascii', off, off + 4);
	const partLength = buf.readUInt32LE(off + 4);
	const contents = buf.slice(off + 8, off + 8 + partLength);
	if (fourcc !== 'ISGN' && fourcc !== 'OSGN' && fourcc !== 'ISG1' && fourcc !== 'OSG1') continue;
	const numElems = contents.readUInt32LE(0);
	console.log(`\n=== ${fourcc}: numElems=${numElems}, contents length=${contents.length}`);
	for (let e = 0; e < numElems; e++) {
		const elemStart = 8 + e * 24;
		const nameOffset = contents.readUInt32LE(elemStart);
		const semanticIdx = contents.readUInt32LE(elemStart + 4);
		const systemType = contents.readUInt32LE(elemStart + 8);
		const componentType = contents.readUInt32LE(elemStart + 12);
		const registerNum = contents.readUInt32LE(elemStart + 16);
		const mask = contents.readUInt8(elemStart + 20);
		const rwMask = contents.readUInt8(elemStart + 21);
		const name = contents.toString('ascii', nameOffset, contents.length).split('\0')[0];
		console.log(`  elem[${e}] name='${name}' semanticIdx=${semanticIdx} systemType=${systemType} componentType=${componentType} registerNum=${registerNum} mask=0x${mask.toString(16)} rwMask=0x${rwMask.toString(16)}`);
	}
}
