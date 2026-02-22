export function explainInstruction(instr, opcode, operands, stateBefore, stateAfter) {
    const { mnemonic } = instr;
    let explanation = "";
    let details = [];
    let flagChanges = [];

    // Register changes
    const regs = ['A', 'B', 'C', 'D', 'E', 'H', 'L', 'PC', 'SP'];
    regs.forEach(r => {
        if (stateBefore.registers[r] !== stateAfter.registers[r]) {
            details.push(`${r} changed from ${hex(stateBefore.registers[r])} to ${hex(stateAfter.registers[r])}`);
        }
    });

    // Flag changes
    const flags = ['Z', 'S', 'CY', 'P', 'AC'];
    flags.forEach(f => {
        if (stateBefore.flags[f] !== stateAfter.flags[f]) {
            flagChanges.push(`${f} flag is now ${stateAfter.flags[f]} (${getFlagReason(f, stateAfter.flags[f])})`);
        }
    });

    if (mnemonic.startsWith('MOV')) {
        const [dest, src] = mnemonic.split(' ')[1].split(',');
        explanation = `${src} register value (${hex(stateBefore.registers[src])}) was copied into ${dest} register.`;
    }
    else if (mnemonic.startsWith('MVI')) {
        const reg = mnemonic.split(' ')[1].split(',')[0];
        explanation = `Immediate value ${hex(operands[0])} was loaded into ${reg} register.`;
    }
    else if (mnemonic.startsWith('ADD')) {
        const src = mnemonic.split(' ')[1];
        const val = src === 'A' ? stateBefore.registers.A : (typeof src === 'string' ? stateBefore.registers[src] : operands[0]);
        explanation = `Value ${hex(val)} was added to Accumulator (${hex(stateBefore.registers.A)}). Result stored in A.`;
    }
    else if (mnemonic.startsWith('SUB')) {
        const src = mnemonic.split(' ')[1];
        const val = typeof src === 'string' ? stateBefore.registers[src] : operands[0];
        explanation = `Value ${hex(val)} was subtracted from Accumulator (${hex(stateBefore.registers.A)}). Result stored in A.`;
    }
    else if (mnemonic === 'DAA') {
        explanation = "Decimal Adjust Accumulator: The binary result in A was adjusted to valid BCD format based on AC and CY flags.";
    }
    else if (mnemonic.startsWith('J')) {
        explanation = `Jump instruction to address ${hex(stateAfter.registers.PC, 4)}. Condition: ${getJumpCondition(mnemonic)}.`;
    }
    else if (mnemonic === 'HLT') {
        explanation = "Halt: CPU execution stops. Power is still on, but processing is paused.";
    }
    else {
        explanation = `Executed ${mnemonic} instruction at address ${hex(stateBefore.registers.PC, 4)}.`;
    }

    return {
        mnemonic,
        address: hex(stateBefore.registers.PC, 4),
        operation: explanation,
        details,
        flags: flagChanges,
        result: `A = ${hex(stateAfter.registers.A)}`
    };
}

function hex(val, len = 2) {
    return val.toString(16).toUpperCase().padStart(len, '0') + 'H';
}

function getFlagReason(flag, val) {
    if (flag === 'Z') return val === 1 ? 'Zero result' : 'Non-zero result';
    if (flag === 'S') return val === 1 ? 'Negative result' : 'Positive result';
    if (flag === 'CY') return val === 1 ? 'Carry/Borrow generated' : 'No carry/borrow';
    if (flag === 'P') return val === 1 ? 'Even parity' : 'Odd parity';
    if (flag === 'AC') return val === 1 ? 'Aux Carry (Bit 3 to 4)' : 'No Aux Carry';
    return '';
}

function getJumpCondition(mnemonic) {
    if (mnemonic === 'JMP') return 'Unconditional';
    if (mnemonic === 'JZ') return 'Result is zero (Z=1)';
    if (mnemonic === 'JNZ') return 'Result is not zero (Z=0)';
    if (mnemonic === 'JC') return 'Carry exists (CY=1)';
    if (mnemonic === 'JNC') return 'No carry (CY=0)';
    return 'Conditional';
}
