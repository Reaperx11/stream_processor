import { readFile } from "node:fs/promises";

const path = import.meta.resolve("#assets/1IPGcC.jpg");

const file = await readFile(new URL(path));

function getFirstByte(buffer: Uint8Array): string {
	const first = buffer[0];

	if (first === undefined) throw new Error("First byte is undefined");

	return first.toString(16);
}

console.log("16 bytes: ", file.subarray(0, 16));
console.log("Size: ", file.length);
console.log("first byte: ", file[0]);
console.log("first byte to hex: ", getFirstByte(file));
