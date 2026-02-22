import React from 'react';
import { Power, RotateCcw } from 'lucide-react';
import { clsx } from 'clsx';

export const PowerPanel = ({ state, onPowerToggle, onReset }) => {
    const isOn = state !== 'STANDBY';
    const isRunning = state === 'RUNNING';
    const isHalted = state === 'HALTED';

    return (
        <div className="hardware-panel p-4 rounded-lg flex flex-col gap-4 w-48">
            <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-gray-500">Power System</span>
                <div className={clsx(
                    "led w-3 h-3",
                    isOn ? "bg-green-500 led-on text-green-500" : "bg-gray-800"
                )} />
            </div>

            <button
                onClick={onPowerToggle}
                className={clsx(
                    "flex items-center justify-center gap-2 p-3 rounded border transition-all active:scale-95",
                    isOn
                        ? "border-red-900 bg-red-950/30 text-red-500 hover:bg-red-900/40"
                        : "border-gray-700 bg-gray-800 text-gray-400 hover:bg-gray-700"
                )}
            >
                <Power size={18} />
                <span className="font-bold text-sm">{isOn ? 'POWER OFF' : 'POWER ON'}</span>
            </button>

            <button
                onClick={onReset}
                disabled={!isOn}
                className="flex items-center justify-center gap-2 p-3 rounded border border-yellow-900 bg-yellow-950/20 text-yellow-600 hover:bg-yellow-900/30 transition-all active:scale-95 disabled:opacity-30 disabled:scale-100"
            >
                <RotateCcw size={18} />
                <span className="font-bold text-sm">SYSTEM RESET</span>
            </button>

            <div className="grid grid-cols-2 gap-2 mt-2">
                <div className="flex flex-col items-center gap-1">
                    <div className={clsx(
                        "led w-4 h-4 rounded-full",
                        isRunning ? "bg-yellow-400 led-on text-yellow-400" : "bg-gray-900"
                    )} />
                    <span className="text-[10px] font-bold text-gray-400">RUN</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                    <div className={clsx(
                        "led w-4 h-4 rounded-full",
                        isHalted ? "bg-red-600 led-on text-red-600" : "bg-gray-900"
                    )} />
                    <span className="text-[10px] font-bold text-gray-400">HALT</span>
                </div>
            </div>
        </div>
    );
};
