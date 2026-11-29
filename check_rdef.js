const fs = require('fs');
const buf = fs.readFileSync(process.argv[2]);
const numChunks = buf.readUInt32LE(28);
for (let i = 0; i < numChunks; i++) {
	const off = buf.readUInt32LE(32 + i * 4);
	const fourcc = buf.toString('ascii', off, off + 4);
	const partLength = buf.readUInt32LE(off + 4);
	if (fourcc !== 'RDEF') continue;
	const contents = buf.slice(off + 8, off + 8 + partLength);
	// cbuffers: CountOffset (offset + count)
	const cbufferOffset = contents.readUInt32LE(0);
	const cbufferCount = contents.readUInt32LE(4);
	const resourceOffset = contents.readUInt32LE(8);
	const resourceCount = contents.readUInt32LE(12);
	const targetVersion = contents.readUInt16LE(16);
	const targetShaderStage = contents.readUInt16LE(18);
	const flags = contents.readUInt32LE(20);
	console.log(`RDEF: cbufferOffset=${cbufferOffset} cbufferCount=${cbufferCount} resourceOffset=${resourceOffset} resourceCount=${resourceCount} targetVersion=0x${targetVersion.toString(16)} targetShaderStage=0x${targetShaderStage.toString(16)} flags=0x${flags.toString(16)}`);
	// cbuffers (24 bytes each):
	for (let c = 0; c < cbufferCount; c++) {
		const cbStart = cbufferOffset + c * 24;
		const nameOffset = contents.readUInt32LE(cbStart);
		const memberCount = contents.readUInt32LE(cbStart + 4);
		const memberOffset = contents.readUInt32LE(cbStart + 8);
		const sizeBytes = contents.readUInt32LE(cbStart + 12);
		const alignBytes = contents.readUInt32LE(cbStart + 16);
		const name = contents.toString('ascii', nameOffset, nameOffset + 64).split('\0')[0];
		console.log(`  cbuffer[${c}] name='${name}' memberCount=${memberCount} memberOffset=${memberOffset} sizeBytes=${sizeBytes} alignBytes=${alignBytes}`);
	}
	// resources:
	for (let r = 0; r < resourceCount; r++) {
		const rStart = resourceOffset + r * 40;
		const nameOffset = contents.readUInt32LE(rStart);
		const type = contents.readUInt32LE(rStart + 4);
		const retType = contents.readUInt32LE(rStart + 8);
		const dimension = contents.readUInt32LE(rStart + 12);
		const sampleCount = contents.readInt32LE(rStart + 16);
		const bindPoint = contents.readUInt32LE(rStart + 20);
		const bindCount = contents.readUInt32LE(rStart + 24);
		const rFlags = contents.readUInt32LE(rStart + 28);
		const space = contents.readUInt32LE(rStart + 32);
		const id = contents.readUInt32LE(rStart + 36);
		const name = contents.toString('ascii', nameOffset, nameOffset + 64).split('\0')[0];
		console.log(`  resource[${r}] name='${name}' type=${type} retType=${retType} dimension=${dimension} sampleCount=${sampleCount} bindPoint=${bindPoint} bindCount=${bindCount} flags=0x${rFlags.toString(16)} space=${space} id=${id}`);
	}
}
