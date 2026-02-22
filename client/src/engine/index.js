import { Memory } from './memory.js';
import { Registers } from './registers.js';
import { Flags } from './flags.js';
import { ExecutionUnit } from './execution.js';

export class Engine {
    constructor() {
        this.memory = new Memory();
        this.registers = new Registers();
        this.flags = new Flags();
        this.executor = new ExecutionUnit(this.registers, this.memory, this.flags);

        this.state = 'STANDBY'; // STANDBY, PROGRAM, RUNNING, HALTED
        this.mode = 'IDLE';

        this.addressPointer = 0x2000;
        this.inputBuffer = "";
        this.isShifted = false;

        this.onUpdate = null;
    }

    powerOn() {
        this.state = 'PROGRAM';
        this.reset();
    }

    powerOff() {
        this.state = 'STANDBY';
        this.reset();
    }

    reset() {
        this.registers.reset();
        this.flags.reset();
        this.executor.isHalting = false;
        this.executor.error = null;
        this.addressPointer = 0x2000;
        this.inputBuffer = "";
        this.isShifted = false;
        this.mode = 'IDLE';
        if (this.state !== 'STANDBY') this.state = 'PROGRAM';
        if (this.onUpdate) this.onUpdate();
    }

    handleKey(key) {
        if (this.state === 'STANDBY') return;
        if (this.state === 'RUNNING') return;

        if (key === 'SHIFT') {
            this.isShifted = !this.isShifted;
            if (this.onUpdate) this.onUpdate();
            return;
        }

        if (this.isShifted) {
            if (key === 'G') {
                this.mode = 'ADDR_ENTRY';
                this.inputBuffer = "";
                this.isShifted = false;
            } else if (key === 'M') {
                this.mode = 'DATA_ENTRY';
                this.inputBuffer = "";
                this.isShifted = false;
            }
            if (this.onUpdate) this.onUpdate();
            return;
        }

        if (key === 'NEXT') {
            this.addressPointer = (this.addressPointer + 1) & 0xFFFF;
            this.inputBuffer = "";
        } else if (key === 'PREV') {
            this.addressPointer = (this.addressPointer - 1) & 0xFFFF;
            this.inputBuffer = "";
        } else if (key === 'RESET') {
            this.reset();
        } else {
            this.inputBuffer += key;
            if (this.mode === 'ADDR_ENTRY' && this.inputBuffer.length === 4) {
                this.addressPointer = parseInt(this.inputBuffer, 16);
                this.inputBuffer = "";
                this.mode = 'IDLE';
            } else if (this.mode === 'DATA_ENTRY' && this.inputBuffer.length === 2) {
                this.memory.write(this.addressPointer, parseInt(this.inputBuffer, 16));
                this.addressPointer = (this.addressPointer + 1) & 0xFFFF;
                this.inputBuffer = "";
            }
        }
        if (this.onUpdate) this.onUpdate();
    }

    step() {
        if (this.state !== 'PROGRAM' && this.state !== 'RUNNING') return false;
        this.state = 'RUNNING';
        const res = this.executor.step();
        this.state = res ? 'PROGRAM' : 'HALTED';
        if (this.onUpdate) this.onUpdate();
        return res;
    }

    stop() {
        this.state = 'PROGRAM';
        if (this.onUpdate) this.onUpdate();
    }

    static delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    async run(onTick, delayMs = 0, isFast = false) {
        if (this.state !== 'PROGRAM') return;
        this.state = 'RUNNING';

        while (this.state === 'RUNNING') {
            const pcBefore = this.registers.PC;
            const regsBefore = {
                A: this.registers.A, B: this.registers.B, C: this.registers.C,
                D: this.registers.D, E: this.registers.E, H: this.registers.H,
                L: this.registers.L, PC: this.registers.PC, SP: this.registers.SP
            };
            const flagsBefore = { ...this.flags };

            const success = this.executor.step();

            if (onTick) onTick({ pcBefore, regsBefore, flagsBefore });

            if (!success) {
                this.state = 'HALTED';
                if (onTick) onTick();
                break;
            }

            if (!isFast) {
                await Engine.delay(delayMs);
            } else {
                await Engine.delay(10); // Small yield
            }
        }
    }

    loadProgram({ address, data }) {
        data.forEach((byte, i) => {
            this.memory.write(address + i, byte);
        });
    }
}
