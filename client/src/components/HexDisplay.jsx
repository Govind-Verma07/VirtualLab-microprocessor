import React from 'react';
import { clsx } from 'clsx';

const Digit = ({ value, blink = false }) => (
    <div className={clsx(
        "segment-display text-4xl w-10 h-14 flex items-center justify-center bg-black rounded shadow-[inset_0_0_15px_rgba(255,0,0,0.5)]",
        blink && "animate-pulse"
    )}>
        {value === null ? " " : value.toString(16).toUpperCase()}
    </div>
);

export const HexDisplay = ({ address = 0, data = 0, mode = 'IDLE', inputBuffer = "" }) => {
    // Pad address and data
    const addrStr = address.toString(16).toUpperCase().padStart(4, '0');
    const dataStr = data.toString(16).toUpperCase().padStart(2, '0');

    // Handle input buffer display
    let showAddr = addrStr;
    let showData = dataStr;

    if (mode === 'ADDR_ENTRY') {
        showAddr = inputBuffer.padEnd(4, '_');
    } else if (mode === 'DATA_ENTRY') {
        showData = inputBuffer.padEnd(2, '_');
    }

    return (
        <div className="flex bg-[#0a0a0a] border-4 border-[#333] p-4 rounded-xl gap-8 shadow-inner">
            <div className="flex flex-col gap-1 items-center">
                <span className="text-[10px] font-bold text-red-900 uppercase">Address Pointer</span>
                <div className="flex gap-1">
                    {showAddr.split('').map((char, i) => (
                        <Digit key={i} value={char === '_' ? null : char} blink={mode === 'ADDR_ENTRY'} />
                    ))}
                </div>
            </div>

            <div className="w-[2px] bg-red-900/20 h-full self-stretch" />

            <div className="flex flex-col gap-1 items-center">
                <span className="text-[10px] font-bold text-red-900 uppercase">Data / Opcode</span>
                <div className="flex gap-1">
                    {showData.split('').map((char, i) => (
                        <Digit key={i} value={char === '_' ? null : char} blink={mode === 'DATA_ENTRY'} />
                    ))}
                </div>
            </div>
        </div>
    );
};
