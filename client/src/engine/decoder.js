/**
 * Opcode definitions for the restricted 8085 set.
 * Returns { mnemonic, bytes, execute: (engine) => ... }
 */

export const OPCODES = {
    // MOV r1, r2
    0x78: { mnemonic: 'MOV A,B', bytes: 1 },
    0x79: { mnemonic: 'MOV A,C', bytes: 1 },
    0x7A: { mnemonic: 'MOV A,D', bytes: 1 },
    0x7B: { mnemonic: 'MOV A,E', bytes: 1 },
    0x7C: { mnemonic: 'MOV A,H', bytes: 1 },
    0x7D: { mnemonic: 'MOV A,L', bytes: 1 },
    0x47: { mnemonic: 'MOV B,A', bytes: 1 },
    0x4F: { mnemonic: 'MOV C,A', bytes: 1 },
    0x57: { mnemonic: 'MOV D,A', bytes: 1 },
    0x5F: { mnemonic: 'MOV E,A', bytes: 1 },
    0x67: { mnemonic: 'MOV H,A', bytes: 1 },
    0x6F: { mnemonic: 'MOV L,A', bytes: 1 },

    // MVI r, data
    0x3E: { mnemonic: 'MVI A', bytes: 2 },
    0x06: { mnemonic: 'MVI B', bytes: 2 },
    0x0E: { mnemonic: 'MVI C', bytes: 2 },
    0x16: { mnemonic: 'MVI D', bytes: 2 },
    0x1E: { mnemonic: 'MVI E', bytes: 2 },
    0x26: { mnemonic: 'MVI H', bytes: 2 },
    0x2E: { mnemonic: 'MVI L', bytes: 2 },

    // LDA, STA
    0x3A: { mnemonic: 'LDA', bytes: 3 },
    0x32: { mnemonic: 'STA', bytes: 3 },

    // LXI
    0x01: { mnemonic: 'LXI B', bytes: 3 },
    0x11: { mnemonic: 'LXI D', bytes: 3 },
    0x21: { mnemonic: 'LXI H', bytes: 3 },
    0x31: { mnemonic: 'LXI SP', bytes: 3 },

    // INX, DCX
    0x03: { mnemonic: 'INX B', bytes: 1 },
    0x13: { mnemonic: 'INX D', bytes: 1 },
    0x23: { mnemonic: 'INX H', bytes: 1 },
    0x33: { mnemonic: 'INX SP', bytes: 1 },
    0x0B: { mnemonic: 'DCX B', bytes: 1 },
    0x1B: { mnemonic: 'DCX D', bytes: 1 },
    0x2B: { mnemonic: 'DCX H', bytes: 1 },
    0x3B: { mnemonic: 'DCX SP', bytes: 1 },

    // ADD, SUB, CMP
    0x80: { mnemonic: 'ADD B', bytes: 1 },
    0x81: { mnemonic: 'ADD C', bytes: 1 },
    0x82: { mnemonic: 'ADD D', bytes: 1 },
    0x83: { mnemonic: 'ADD E', bytes: 1 },
    0x84: { mnemonic: 'ADD H', bytes: 1 },
    0x85: { mnemonic: 'ADD L', bytes: 1 },
    0xC6: { mnemonic: 'ADI', bytes: 2 },
    0x90: { mnemonic: 'SUB B', bytes: 1 },
    0x91: { mnemonic: 'SUB C', bytes: 1 },
    0x92: { mnemonic: 'SUB D', bytes: 1 },
    0x93: { mnemonic: 'SUB E', bytes: 1 },
    0x94: { mnemonic: 'SUB H', bytes: 1 },
    0x95: { mnemonic: 'SUB L', bytes: 1 },
    0xD6: { mnemonic: 'SUI', bytes: 2 },
    0xB8: { mnemonic: 'CMP B', bytes: 1 },
    0xB9: { mnemonic: 'CMP C', bytes: 1 },
    0xFE: { mnemonic: 'CPI', bytes: 2 },

    // INR, DCR
    0x3C: { mnemonic: 'INR A', bytes: 1 },
    0x04: { mnemonic: 'INR B', bytes: 1 },
    0x0C: { mnemonic: 'INR C', bytes: 1 },
    0x14: { mnemonic: 'INR D', bytes: 1 },
    0x1C: { mnemonic: 'INR E', bytes: 1 },
    0x24: { mnemonic: 'INR H', bytes: 1 },
    0x2C: { mnemonic: 'INR L', bytes: 1 },
    0x3D: { mnemonic: 'DCR A', bytes: 1 },
    0x05: { mnemonic: 'DCR B', bytes: 1 },
    0x0D: { mnemonic: 'DCR C', bytes: 1 },
    0x15: { mnemonic: 'DCR D', bytes: 1 },
    0x1D: { mnemonic: 'DCR E', bytes: 1 },
    0x25: { mnemonic: 'DCR H', bytes: 1 },
    0x2D: { mnemonic: 'DCR L', bytes: 1 },

    // Jumps
    0xC3: { mnemonic: 'JMP', bytes: 3 },
    0xDA: { mnemonic: 'JC', bytes: 3 },
    0xD2: { mnemonic: 'JNC', bytes: 3 },
    0xCA: { mnemonic: 'JZ', bytes: 3 },
    0xC2: { mnemonic: 'JNZ', bytes: 3 },

    // Others
    0x27: { mnemonic: 'DAA', bytes: 1 },
    0xE6: { mnemonic: 'ANI', bytes: 2 },
    0x07: { mnemonic: 'RLC', bytes: 1 },
    0xAF: { mnemonic: 'XRA A', bytes: 1 }, // Added for convenience in experiments
    0xA8: { mnemonic: 'XRA B', bytes: 1 },
    0xA9: { mnemonic: 'XRA C', bytes: 1 },
    0xAA: { mnemonic: 'XRA D', bytes: 1 },
    0xAB: { mnemonic: 'XRA E', bytes: 1 },
    0xAC: { mnemonic: 'XRA H', bytes: 1 },
    0xAD: { mnemonic: 'XRA L', bytes: 1 },
    0x76: { mnemonic: 'HLT', bytes: 1 },
};

export class Decoder {
    static getInstruction(opcode) {
        return OPCODES[opcode] || null;
    }
}
