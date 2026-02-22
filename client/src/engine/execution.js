import { OPCODES } from './decoder.js';

export class ExecutionUnit {
    constructor(registers, memory, flags) {
        this.registers = registers;
        this.memory = memory;
        this.flags = flags;
        this.isHalting = false;
        this.error = null;
        this.onWrite = null; // Callback for UI bus animation
        this.onBusActivity = null; // Callback for general bus activity (read/write)
    }

    step() {
        if (this.isHalting) return false;

        const pc = this.registers.PC;
        const opcode = this.memory.read(pc);
        if (this.onBusActivity) this.onBusActivity(pc, opcode, 'read');
        const instr = OPCODES[opcode];

        if (!instr) {
            this.error = `Invalid Opcode: ${opcode.toString(16).toUpperCase()}H at ${pc.toString(16).toUpperCase()}H`;
            this.isHalting = true;
            return false;
        }

        // Protection: Prevent writing to code segment during execution
        // (This check should actually happen in memory.write, but let's handle logic here)

        const operand1 = this.memory.read(pc + 1);
        const operand2 = this.memory.read(pc + 2);
        const fullOperand = (operand2 << 8) | operand1;

        let nextPC = pc + instr.bytes;
        let pcChanged = false;

        // Execute instruction
        switch (opcode) {
            // MOV
            case 0x78: this.registers.A = this.registers.B; break;
            case 0x79: this.registers.A = this.registers.C; break;
            case 0x7A: this.registers.A = this.registers.D; break;
            case 0x7B: this.registers.A = this.registers.E; break;
            case 0x7C: this.registers.A = this.registers.H; break;
            case 0x7D: this.registers.A = this.registers.L; break;
            case 0x47: this.registers.B = this.registers.A; break;
            case 0x4F: this.registers.C = this.registers.A; break;
            case 0x57: this.registers.D = this.registers.A; break;
            case 0x5F: this.registers.E = this.registers.A; break;
            case 0x67: this.registers.H = this.registers.A; break;
            case 0x6F: this.registers.L = this.registers.A; break;

            // MVI
            case 0x3E: this.registers.A = operand1; break;
            case 0x06: this.registers.B = operand1; break;
            case 0x0E: this.registers.C = operand1; break;
            case 0x16: this.registers.D = operand1; break;
            case 0x1E: this.registers.E = operand1; break;
            case 0x26: this.registers.H = operand1; break;
            case 0x2E: this.registers.L = operand1; break;

            // LDA, STA
            case 0x3A: this.registers.A = this.memory.read(fullOperand); break;
            case 0x32:
                this.validateWrite(fullOperand);
                this.memory.write(fullOperand, this.registers.A);
                if (this.onWrite) this.onWrite(fullOperand, this.registers.A);
                break;

            // LXI
            case 0x01: this.registers.BC = fullOperand; break;
            case 0x11: this.registers.DE = fullOperand; break;
            case 0x21: this.registers.HL = fullOperand; break;
            case 0x31: this.registers.SP = fullOperand; break;

            // INX
            case 0x03: this.registers.BC = (this.registers.BC + 1) & 0xFFFF; break;
            case 0x13: this.registers.DE = (this.registers.DE + 1) & 0xFFFF; break;
            case 0x23: this.registers.HL = (this.registers.HL + 1) & 0xFFFF; break;
            case 0x33: this.registers.SP = (this.registers.SP + 1) & 0xFFFF; break;

            // DCX
            case 0x0B: this.registers.BC = (this.registers.BC - 1) & 0xFFFF; break;
            case 0x1B: this.registers.DE = (this.registers.DE - 1) & 0xFFFF; break;
            case 0x2B: this.registers.HL = (this.registers.HL - 1) & 0xFFFF; break;
            case 0x3B: this.registers.SP = (this.registers.SP - 1) & 0xFFFF; break;

            // ADD
            case 0x80: this._add(this.registers.B); break;
            case 0x81: this._add(this.registers.C); break;
            case 0x82: this._add(this.registers.D); break;
            case 0x83: this._add(this.registers.E); break;
            case 0x84: this._add(this.registers.H); break;
            case 0x85: this._add(this.registers.L); break;
            case 0xC6: this._add(operand1); break;

            // SUB
            case 0x90: this._sub(this.registers.B); break;
            case 0x91: this._sub(this.registers.C); break;
            case 0x92: this._sub(this.registers.D); break;
            case 0x93: this._sub(this.registers.E); break;
            case 0x94: this._sub(this.registers.H); break;
            case 0x95: this._sub(this.registers.L); break;
            case 0xD6: this._sub(operand1); break;

            // CMP
            case 0xB8: this._cmp(this.registers.B); break;
            case 0xB9: this._cmp(this.registers.C); break;
            case 0xFE: this._cmp(operand1); break;

            // INR
            case 0x3C: this.registers.A = this._inr(this.registers.A); break;
            case 0x04: this.registers.B = this._inr(this.registers.B); break;
            case 0x0C: this.registers.C = this._inr(this.registers.C); break;
            case 0x14: this.registers.D = this._inr(this.registers.D); break;
            case 0x1C: this.registers.E = this._inr(this.registers.E); break;
            case 0x24: this.registers.H = this._inr(this.registers.H); break;
            case 0x2C: this.registers.L = this._inr(this.registers.L); break;

            // DCR
            case 0x3D: this.registers.A = this._dcr(this.registers.A); break;
            case 0x05: this.registers.B = this._dcr(this.registers.B); break;
            case 0x0D: this.registers.C = this._dcr(this.registers.C); break;
            case 0x15: this.registers.D = this._dcr(this.registers.D); break;
            case 0x1D: this.registers.E = this._dcr(this.registers.E); break;
            case 0x25: this.registers.H = this._dcr(this.registers.H); break;
            case 0x2D: this.registers.L = this._dcr(this.registers.L); break;

            // Jump Logic
            case 0xC3: nextPC = fullOperand; pcChanged = true; break;
            case 0xDA: if (this.flags.CY === 1) { nextPC = fullOperand; pcChanged = true; } break;
            case 0xD2: if (this.flags.CY === 0) { nextPC = fullOperand; pcChanged = true; } break;
            case 0xCA: if (this.flags.Z === 1) { nextPC = fullOperand; pcChanged = true; } break;
            case 0xC2: if (this.flags.Z === 0) { nextPC = fullOperand; pcChanged = true; } break;

            // ANI, RLC, XRA
            case 0xE6: this._ani(operand1); break;
            case 0x07: this._rlc(); break;
            case 0xAF: this._xra(this.registers.A); break;
            case 0xA8: this._xra(this.registers.B); break;
            case 0xA9: this._xra(this.registers.C); break;
            case 0xAA: this._xra(this.registers.D); break;
            case 0xAB: this._xra(this.registers.E); break;
            case 0xAC: this._xra(this.registers.H); break;
            case 0xAD: this._xra(this.registers.L); break;

            // DAA
            case 0x27: this._daa(); break;

            // HLT
            case 0x76: this.isHalting = true; break;
        }

        if (!pcChanged) {
            this.registers.PC = nextPC;
        } else {
            this.registers.PC = nextPC;
        }

        return !this.isHalting;
    }

    validateWrite(address) {
        if (address >= 0x2000 && address <= 0x20FF) {
            throw new Error("Execution Error: Attempt to write to code segment (2000H-20FFH)");
        }
    }

    // Arithmetic Helpers
    _add(val) {
        const res = this.registers.A + val;
        this.flags.AC = ((this.registers.A & 0x0F) + (val & 0x0F) > 0x0F) ? 1 : 0;
        this.flags.CY = (res > 0xFF) ? 1 : 0;
        this.registers.A = res & 0xFF;
        this.flags.update(this.registers.A);
    }

    _sub(val) {
        // 8085 SUI/SUB: A = A - val
        // Carry flag is set if borrow (i.e. if val > A)
        const res = this.registers.A - val;
        this.flags.AC = ((this.registers.A & 0x0F) < (val & 0x0F)) ? 0 : 1; // 8085 AC is weird with sub, but usually 1 if no half-borrow
        // Standard interpretation for 8085 SUB AC: set if no borrow from bit 4
        this.flags.CY = (this.registers.A < val) ? 1 : 0;
        this.registers.A = res & 0xFF;
        this.flags.update(this.registers.A);
    }

    _cmp(val) {
        const res = this.registers.A - val;
        this.flags.CY = (this.registers.A < val) ? 1 : 0;
        this.flags.update(res & 0xFF);
    }

    _inr(reg) {
        const res = (reg + 1) & 0xFF;
        this.flags.AC = ((reg & 0x0F) + 1 > 0x0F) ? 1 : 0;
        this.flags.update(res, { affectCY: false });
        return res;
    }

    _dcr(reg) {
        const res = (reg - 1) & 0xFF;
        this.flags.AC = ((reg & 0x0F) === 0) ? 0 : 1;
        this.flags.update(res, { affectCY: false });
        return res;
    }

    _ani(val) {
        this.registers.A &= val;
        this.flags.update(this.registers.A, { CY: 0, AC: 1 });
    }

    _xra(val) {
        this.registers.A ^= val;
        this.flags.update(this.registers.A, { CY: 0, AC: 0 });
    }

    _rlc() {
        const carry = (this.registers.A & 0x80) >> 7;
        this.registers.A = ((this.registers.A << 1) | carry) & 0xFF;
        this.flags.CY = carry;
    }

    _daa() {
        let a = this.registers.A;
        let increment = 0;
        let cy = this.flags.CY;

        if ((a & 0x0F) > 9 || this.flags.AC === 1) {
            increment += 0x06;
        }

        // Check if adding 06 causes carry to upper nibble
        const tempAC = ((a & 0x0F) + (increment & 0x0F) > 0x0F) ? 1 : 0;

        if (((a + increment) >> 4) > 9 || cy === 1) {
            increment += 0x60;
            cy = 1;
        }

        const res = (a + increment);
        if (res > 0xFF) cy = 1;

        this.registers.A = res & 0xFF;
        this.flags.update(this.registers.A);
        this.flags.CY = cy;
        this.flags.AC = tempAC;
    }
}
