import React from 'react';
import { Info, X, ChevronRight, Cpu } from 'lucide-react';

export const EducationalPopup = ({ data, onClose, onNext }) => {
    if (!data) return null;

    return (
        <div className="fixed top-24 right-8 w-80 hardware-panel border-l-4 border-l-amber-600 bg-gray-900/95 backdrop-blur shadow-2xl rounded-r-xl z-50 animate-in slide-in-from-right duration-300">
            <div className="flex items-center justify-between p-3 border-b border-gray-800 bg-black/40">
                <div className="flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-amber-500" />
                    <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest">Execution Deep-Dive</span>
                </div>
                <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">
                    <X className="w-4 h-4" />
                </button>
            </div>

            <div className="p-4 flex flex-col gap-4 overflow-y-auto max-h-[70vh] custom-scrollbar">
                <div className="flex flex-col gap-1">
                    <div className="text-[10px] font-bold text-gray-500 uppercase">Instruction @ {data.address}</div>
                    <div className="text-xl font-black text-white font-mono tracking-tight">{data.mnemonic}</div>
                </div>

                <div className="space-y-2">
                    <h4 className="text-[10px] font-bold text-cyan-500 uppercase border-b border-cyan-900/30 pb-1">Operation</h4>
                    <p className="text-sm text-gray-300 leading-snug">{data.operation}</p>
                </div>

                {data.details.length > 0 && (
                    <div className="space-y-2">
                        <h4 className="text-[10px] font-bold text-green-500 uppercase border-b border-green-900/30 pb-1">State Changes</h4>
                        <ul className="space-y-1">
                            {data.details.map((d, i) => (
                                <li key={i} className="text-[11px] text-gray-400 font-mono flex items-center gap-2">
                                    <div className="w-1 h-1 bg-green-500 rounded-full" />
                                    {d}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {data.flags.length > 0 && (
                    <div className="space-y-2">
                        <h4 className="text-[10px] font-bold text-red-500 uppercase border-b border-red-900/30 pb-1">Flags Updated</h4>
                        <ul className="space-y-1">
                            {data.flags.map((f, i) => (
                                <li key={i} className="text-[11px] text-gray-400 italic flex items-start gap-2">
                                    <span className="text-red-500 text-[8px] mt-1">●</span>
                                    {f}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                <div className="mt-2 pt-3 border-t border-gray-800 flex justify-between items-center">
                    <div className="text-[10px] font-bold text-gray-600 uppercase">Final State: <span className="text-white">{data.result}</span></div>
                    <button
                        onClick={onNext}
                        className="text-[10px] font-black bg-amber-600/20 hover:bg-amber-600 text-amber-500 hover:text-white px-3 py-1 rounded border border-amber-900/50 transition-all flex items-center gap-1"
                    >
                        NEXT STEP <ChevronRight className="w-3 h-3" />
                    </button>
                </div>
            </div>
        </div>
    );
};
