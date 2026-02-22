import React from 'react';
import { clsx } from 'clsx';

const Key = ({ label, onClick, className, variant = 'hex' }) => (
    <button
        onClick={onClick}
        className={clsx(
            "w-12 h-12 rounded border-2 flex items-center justify-center font-bold text-lg transition-all active:scale-90 active:bg-gray-700 select-none",
            variant === 'hex' ? "bg-gray-800 border-gray-600 text-cyan-400 hover:border-cyan-500" :
                variant === 'func' ? "bg-amber-900/30 border-amber-800 text-amber-500 hover:border-amber-500" :
                    variant === 'shift' ? "bg-red-900/30 border-red-800 text-red-500 hover:border-red-500" :
                        "bg-blue-900/30 border-blue-800 text-blue-500 hover:border-blue-500",
            className
        )}
    >
        {label}
    </button>
);

export const Keypad = ({ onKey, isShifted }) => {
    const hexKeys = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'A', 'B', 'C', 'D', 'E', 'F'];
    const funcKeys = [
        { label: 'SHIFT', key: 'SHIFT', variant: 'shift' },
        { label: 'G', key: 'G', variant: 'func' },
        { label: 'M', key: 'M', variant: 'func' },
        { label: 'NEXT', key: 'NEXT', variant: 'nav' },
        { label: 'PREV', key: 'PREV', variant: 'nav' },
        { label: 'RESET', key: 'RESET', variant: 'nav' }
    ];

    return (
        <div className="hardware-panel p-4 rounded-xl flex flex-col gap-4 w-fit shadow-2xl">
            <div className="grid grid-cols-4 gap-2">
                {hexKeys.map(k => (
                    <Key key={k} label={k} onClick={() => onKey(k)} />
                ))}
            </div>
            <div className="grid grid-cols-3 gap-2 border-t border-gray-800 pt-3">
                {funcKeys.map(k => (
                    <Key
                        key={k.key}
                        label={k.label}
                        onClick={() => onKey(k.key)}
                        variant={k.variant}
                        className={k.key === 'SHIFT' && isShifted ? "bg-red-600 border-red-400 text-white animate-pulse" : ""}
                    />
                ))}
            </div>
            <div className="mt-2 text-[10px] font-bold text-gray-700 uppercase tracking-tighter text-center italic">
                ET-8085 Interface Control Unit
            </div>
        </div>
    );
};
