export class Memory {
    constructor() {
        this.buffer = new Uint8Array(65536); // 64KB
        this.codeRange = [0x2000, 0x20FF];
        this.arithmeticRange = [0x2500, 0x250F];
        this.arrayRange = [0x3000, 0x30FF];
        this.writeLock = false;
    }

    read(address) {
        return this.buffer[address & 0xFFFF];
    }

    write(address, value) {
        const addr = address & 0xFFFF;

        if (this.writeLock) {
            return; // Prevent write if locked
        }

        // Validate write access
        // During execution, writing to code segment should be prevented if requested
        // But for "LOAD PROGRAM", we need to write to it.
        // The engine's execution loop will handle the protection.

        this.buffer[addr] = value & 0xFF;
    }

    loadProgram(startAddress, hexCodes) {
        for (let i = 0; i < hexCodes.length; i++) {
            this.write(startAddress + i, hexCodes[i]);
        }
    }

    reset() {
        this.buffer.fill(0);
    }

    getRange(start, length) {
        return this.buffer.slice(start, start + length);
    }
}
