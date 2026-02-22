import React from 'react';
import { Play, SkipForward, Square, Download } from 'lucide-react';

export const ControlPanel = ({ state, onStep, onRun, onStop, onLoad }) => {
    const isOn = state !== 'STANDBY';
    const isRunning = state === 'RUNNING';

    return (
        <div className="hardware-panel p-4 rounded-lg flex items-center justify-between gap-4">
            <div className="flex gap-3">
                <button
                    onClick={onStep}
                    disabled={!isOn || isRunning}
                    className="flex flex-col items-center gap-1 group disabled:opacity-30"
                >
                    <div className="p-3 bg-gray-800 rounded-full border border-gray-700 group-active:translate-y-0.5 transition-all hover:bg-gray-700 text-cyan-400">
                        <SkipForward size={20} />
                    </div>
                    <span className="text-[9px] font-bold text-gray-500 uppercase tracking-tighter">Step</span>
                </button>

                <button
                    onClick={isRunning ? onStop : onRun}
                    disabled={!isOn || state === 'HALTED'}
                    className="flex flex-col items-center gap-1 group disabled:opacity-30"
                >
                    <div className={`p-3 rounded-full border border-gray-700 group-active:translate-y-0.5 transition-all ${isRunning ? 'bg-red-900/30 text-red-500 hover:bg-red-900/50' : 'bg-green-900/30 text-green-500 hover:bg-green-900/50'}`}>
                        {isRunning ? <Square size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
                    </div>
                    <span className="text-[9px] font-bold text-gray-500 uppercase tracking-tighter">{isRunning ? 'Stop' : 'Run'}</span>
                </button>
            </div>

            <div className="h-10 w-[1px] bg-gray-800" />

            <button
                onClick={onLoad}
                disabled={!isOn || isRunning}
                className="flex items-center gap-2 px-4 py-3 bg-blue-900/20 border border-blue-900 text-blue-400 rounded-lg hover:bg-blue-900/40 transition-all active:scale-95 disabled:opacity-30"
            >
                <Download size={18} />
                <span className="text-xs font-bold uppercase">Load Experiment</span>
            </button>
        </div>
    );
};
