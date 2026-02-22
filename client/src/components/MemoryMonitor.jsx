import React, { useState } from 'react';
import { OPCODES } from '../engine/decoder';

export const MemoryMonitor = ({ memory, pc, onUpdateCell }) => {
    const [activeRange, setActiveRange] = useState('CODE'); // CODE, ARITH, ARRAY

    const ranges = {
        CODE: { start: 0x2000, end: 0x203F },
        ARITH: { start: 0x2500, end: 0x250F },
        ARRAY: { start: 0x3000, end: 0x301F },
    };

    const { start, end } = ranges[activeRange];
    const rows = [];
    for (let i = start; i <= end; i++) {
        const value = memory.read(i);
        const instr = OPCODES[value];
        rows.push({
            address: i,
            value: value,
            mnemonic: instr ? instr.mnemonic : '-'
        });
    }

    return (
        <div className="hardware-panel p-4 rounded-lg flex flex-col gap-3 h-[400px]">
            <div className="flex items-center justify-between border-b border-gray-800 pb-2">
                <span className="text-xs font-bold uppercase tracking-widest text-gray-500">Memory Monitor</span>
                <div className="flex gap-2">
                    {Object.keys(ranges).map(r => (
                        <button
                            key={r}
                            onClick={() => setActiveRange(r)}
                            className={`text-[10px] px-2 py-1 rounded border ${activeRange === r ? 'border-cyan-500 text-cyan-500 bg-cyan-950/20' : 'border-gray-800 text-gray-500'}`}
                        >
                            {r}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar">
                <table className="w-full text-left text-[11px] font-mono">
                    <thead className="sticky top-0 bg-[#111] text-gray-600 uppercase border-b border-gray-800">
                        <tr>
                            <th className="p-1">Address</th>
                            <th className="p-1">Hex</th>
                            <th className="p-1">Mnemonic</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map(row => (
                            <tr
                                key={row.address}
                                id={`mem-${row.address}`}
                                className={`border-b border-gray-900/50 ${pc === row.address ? 'bg-amber-900/20 text-amber-500' : 'text-gray-400'}`}
                            >
                                <td className="p-1">{row.address.toString(16).toUpperCase().padStart(4, '0')}H</td>
                                <td className="p-1">
                                    <input
                                        type="text"
                                        value={row.value.toString(16).toUpperCase().padStart(2, '0')}
                                        onChange={(e) => {
                                            const val = parseInt(e.target.value, 16);
                                            if (!isNaN(val)) onUpdateCell(row.address, val & 0xFF);
                                        }}
                                        className="bg-transparent border-none focus:outline-none w-8 text-center"
                                    />
                                </td>
                                <td className="p-1 opacity-60">{row.mnemonic}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
