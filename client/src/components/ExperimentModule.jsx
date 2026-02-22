import React, { useState } from 'react';
import { BookOpen, HelpCircle, ListChecks, FileText, ChevronRight, ChevronLeft } from 'lucide-react';

export const ExperimentModule = ({ experiment, onToggleOption }) => {
    const [activeTab, setActiveTab] = useState('theory');

    if (!experiment) return null;

    return (
        <div className="hardware-panel p-5 rounded-xl flex flex-col gap-5 h-[600px] overflow-hidden">
            <div className="flex flex-col gap-1 border-b border-gray-800 pb-3">
                <h2 className="text-lg font-black text-amber-500 uppercase tracking-tight">
                    LAB EXP #{experiment.id}
                </h2>
                <div className="text-sm font-bold text-gray-400 uppercase tracking-tighter">
                    {experiment.title}
                </div>
            </div>

            {/* Grouping Toggles (if applicable) */}
            {experiment.options && (
                <div className="flex gap-2 p-1 bg-black/40 rounded border border-gray-800">
                    {experiment.options.map(opt => (
                        <button
                            key={opt.id}
                            onClick={() => onToggleOption(opt)}
                            className={`flex-1 text-[10px] font-bold py-1 px-2 rounded transition-all ${opt.active ? 'bg-amber-600 text-white' : 'text-gray-600 hover:text-gray-400'}`}
                        >
                            {opt.label}
                        </button>
                    ))}
                </div>
            )}

            {/* Tabs */}
            <div className="flex border-b border-gray-900">
                {['theory', 'procedure', 'program', 'viva'].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`flex-1 py-2 text-[10px] font-black uppercase tracking-widest border-b-2 transition-all ${activeTab === tab ? 'border-red-600 text-red-500' : 'border-transparent text-gray-700 hover:text-gray-500'}`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 text-xs leading-relaxed text-gray-500">
                {activeTab === 'theory' && (
                    <div className="space-y-4">
                        <section className="space-y-2">
                            <h4 className="font-bold text-gray-400 underline uppercase">Aim</h4>
                            <p className="italic">{experiment.aim}</p>
                        </section>
                        <section className="space-y-2">
                            <h4 className="font-bold text-gray-400 underline uppercase">Theory</h4>
                            <p>{experiment.theory}</p>
                        </section>
                    </div>
                )}

                {activeTab === 'procedure' && (
                    <div className="space-y-4">
                        <h4 className="font-bold text-gray-400 underline uppercase">Physical Kit Procedure</h4>
                        <ol className="list-decimal list-inside space-y-3">
                            <li>Press <span className="text-red-600 font-bold">POWER ON</span>.</li>
                            <li>Press <span className="text-amber-600 font-bold">SHIFT + G</span> to enter Address Entry mode.</li>
                            <li>Enter <span className="font-mono text-cyan-400 bg-black px-1">2000</span> (Start Address).</li>
                            <li>Press <span className="text-amber-600 font-bold">SHIFT + M</span> to enter Memory (Data Entry) mode.</li>
                            <li>Enter Hex Opcode for each step (Address auto-increments).</li>
                            <li>Press <span className="text-blue-500 font-bold">NEXT</span> to verify or skip.</li>
                            <li>Press <span className="text-green-600 font-bold">RUN</span> to execute.</li>
                        </ol>
                    </div>
                )}

                {activeTab === 'program' && (
                    <div className="space-y-3">
                        <h4 className="font-bold text-gray-400 underline uppercase">Memory Map (2000H - 2500H)</h4>
                        <div className="bg-black/40 rounded border border-gray-800 overflow-hidden">
                            <table className="w-full text-left font-mono text-[10px]">
                                <thead className="bg-[#111] text-gray-700">
                                    <tr>
                                        <th className="p-2">Addr</th>
                                        <th className="p-2">Hex</th>
                                        <th className="p-2 text-right">Mnem</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {experiment.hexCodes.map((hex, i) => (
                                        <tr key={i} className="border-t border-gray-900/50">
                                            <td className="p-2 text-gray-600">{(0x2000 + i).toString(16).toUpperCase()}H</td>
                                            <td className="p-2 text-amber-700 font-bold">{hex.toString(16).toUpperCase().padStart(2, '0')}H</td>
                                            <td className="p-2 text-right text-gray-500 italic opacity-50">step {i + 1}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === 'viva' && (
                    <div className="space-y-4">
                        <h4 className="font-bold text-gray-400 underline uppercase">Viva Questions</h4>
                        <div className="space-y-3">
                            <p className="font-bold text-gray-400">Q1: What does the DAA instruction do?</p>
                            <p className="pl-4 opacity-80">A: It adjusts the result of binary addition into BCD format based on AC and CY flags.</p>
                            <p className="font-bold text-gray-400">Q2: Why use LXI instead of MVI for addresses?</p>
                            <p className="pl-4 opacity-80">A: LXI loads 16-bit data into a register pair (BC, DE, HL, or SP).</p>
                        </div>
                    </div>
                )}
            </div>

            <div className="text-[9px] text-gray-800 uppercase font-black text-center mt-auto pt-3 border-t border-gray-900 tracking-tighter">
                ET-8085ADLDC MANUAL • CONFIDENTIAL
            </div>
        </div>
    );
};
