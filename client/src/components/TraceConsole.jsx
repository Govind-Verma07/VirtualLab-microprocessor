import React, { useEffect, useRef } from 'react';

export const TraceConsole = ({ logs }) => {
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [logs]);

    return (
        <div className="hardware-panel p-4 rounded-lg flex flex-col gap-2 h-48">
            <div className="flex items-center justify-between border-b border-gray-800 pb-1">
                <span className="text-xs font-bold uppercase tracking-widest text-gray-500">Execution Trace</span>
                <span className="text-[10px] text-gray-700 font-mono">Real-time Debug Output</span>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-1 font-mono text-[11px]">
                {logs.length === 0 ? (
                    <div className="text-gray-800 italic">Waiting for execution...</div>
                ) : (
                    logs.map((log, i) => (
                        <div key={i} className="flex gap-2 border-l-2 border-gray-800 pl-2 py-1 hover:bg-white/5 transition-colors">
                            <span className="text-gray-600">[{log.pc}]</span>
                            <span className="text-cyan-600 font-bold">{log.instr}</span>
                            <span className="text-gray-400">{log.details}</span>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};
