export class Flags {
    constructor() {
        this.S = 0;  // Sign
        this.Z = 0;  // Zero
        this.AC = 0; // Auxiliary Carry
        this.P = 0;  // Parity
        this.CY = 0; // Carry
    }

    reset() {
        this.S = 0;
        this.Z = 0;
        this.AC = 0;
        this.P = 0;
        this.CY = 0;
    }

    update(value, options = {}) {
        const v = value & 0xFF;

        if (options.Z !== undefined) this.Z = options.Z;
        else if (options.affectZ !== false) this.Z = (v === 0) ? 1 : 0;

        if (options.S !== undefined) this.S = options.S;
        else if (options.affectS !== false) this.S = (v & 0x80) ? 1 : 0;

        if (options.P !== undefined) this.P = options.P;
        else if (options.affectP !== false) {
            // Parity: 1 if even number of 1s
            let ones = 0;
            let temp = v;
            for (let i = 0; i < 8; i++) {
                if (temp & 1) ones++;
                temp >>= 1;
            }
            this.P = (ones % 2 === 0) ? 1 : 0;
        }

        if (options.CY !== undefined) this.CY = options.CY;
        if (options.AC !== undefined) this.AC = options.AC;
    }

    getByte() {
        // 8085 Flag Byte: S Z X AC X P X CY (X are undefined, usually 0 or fixed)
        return (this.S << 7) | (this.Z << 6) | (0 << 5) | (this.AC << 4) | (0 << 3) | (this.P << 2) | (1 << 1) | (this.CY << 0);
    }

    setByte(byte) {
        this.S = (byte >> 7) & 1;
        this.Z = (byte >> 6) & 1;
        this.AC = (byte >> 4) & 1;
        this.P = (byte >> 2) & 1;
        this.CY = (byte >> 0) & 1;
    }
}
