import React from 'react';

const SegmentDigit = ({ value }) => {
    return (
        <div className="segment-display text-2xl min-w-[2.5rem] flex justify-center items-center">
            {value.toString(16).toUpperCase().padStart(1, '0')}
        </div>
    );
};

const RegisterBox = ({ label, value, bytes = 1, highlight = false }) => {
    const hex = value.toString(16).toUpperCase().padStart(bytes * 2, '0');

    return (
        <div className={`p-2 rounded border transition-colors ${highlight ? 'border-red-500 bg-red-950/20' : 'border-gray-800 bg-black/40'}`}>
            <div className="text-[10px] font-bold text-gray-500 uppercase mb-1">{label}</div>
            <div className="segment-display text-xl text-center">
                {hex}
            </div>
        </div>
    );
};

export const RegisterPanel = ({ registers, flags }) => {
    return (
        <div className="hardware-panel p-4 rounded-lg flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-gray-500">Internal Registers</span>

            <div className="grid grid-cols-4 gap-2">
                <RegisterBox label="Accumulator (A)" value={registers.A} highlight />
                <RegisterBox label="B" value={registers.B} />
                <RegisterBox label="C" value={registers.C} />
                <RegisterBox label="D" value={registers.D} />
                <RegisterBox label="E" value={registers.E} />
                <RegisterBox label="H" value={registers.H} />
                <RegisterBox label="L" value={registers.L} />
                <div className="flex flex-col items-center justify-center p-2 rounded border border-gray-800 bg-black/20">
                    <div className="text-[10px] font-bold text-gray-500 uppercase mb-1">Flags (SZ-AC-P-C)</div>
                    <div className="flex gap-1">
                        <span className={`text-xs font-bold ${flags.S ? 'text-red-500' : 'text-gray-700'}`}>S</span>
                        <span className={`text-xs font-bold ${flags.Z ? 'text-red-500' : 'text-gray-700'}`}>Z</span>
                        <span className="text-xs font-bold text-gray-800">-</span>
                        <span className={`text-xs font-bold ${flags.AC ? 'text-red-500' : 'text-gray-700'}`}>AC</span>
                        <span className="text-xs font-bold text-gray-800">-</span>
                        <span className={`text-xs font-bold ${flags.P ? 'text-red-500' : 'text-gray-700'}`}>P</span>
                        <span className="text-xs font-bold text-gray-800">-</span>
                        <span className={`text-xs font-bold ${flags.CY ? 'text-red-500' : 'text-gray-700'}`}>C</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <RegisterBox label="Program Counter (PC)" value={registers.PC} bytes={2} />
                <RegisterBox label="Stack Pointer (SP)" value={registers.SP} bytes={2} />
            </div>
        </div>
    );
};
