export class Registers {
    constructor() {
        this.reset();
    }

    reset() {
        this.A = 0x00;
        this.B = 0x00;
        this.C = 0x00;
        this.D = 0x00;
        this.E = 0x00;
        this.H = 0x00;
        this.L = 0x00;
        this.PC = 0x2000;
        this.SP = 0xFFFF;
    }

    // 16-bit register pair accessors
    get BC() { return (this.B << 8) | this.C; }
    set BC(val) {
        this.B = (val >> 8) & 0xFF;
        this.C = val & 0xFF;
    }

    get DE() { return (this.D << 8) | this.E; }
    set DE(val) {
        this.D = (val >> 8) & 0xFF;
        this.E = val & 0xFF;
    }

    get HL() { return (this.H << 8) | this.L; }
    set HL(val) {
        this.H = (val >> 8) & 0xFF;
        this.L = val & 0xFF;
    }

    getSP() { return this.SP; }
    setSP(val) { this.SP = val & 0xFFFF; }

    getPC() { return this.PC; }
    setPC(val) { this.PC = val & 0xFFFF; }
}
