import React, { useEffect, useState } from 'react';
import { clsx } from 'clsx';

export const BusPanel = ({ address, data, activity }) => {
    // activity: { type: 'READ' | 'WRITE' | 'FETCH', address: number, data: number, timestamp: number }
    const [active, setActive] = useState(false);
    const [glowIndex, setGlowIndex] = useState(-1);

    useEffect(() => {
        if (activity) {
            setActive(true);

            if (activity.type === 'FETCH') {
                // Sequential glow animation for address bus
                let i = 0;
                const interval = setInterval(() => {
                    setGlowIndex(i);
                    i++;
                    if (i > 15) {
                        clearInterval(interval);
                        setTimeout(() => setGlowIndex(-1), 100);
                    }
                }, 20);
            }

            const timer = setTimeout(() => {
                setActive(false);
                if (activity.type !== 'FETCH') setGlowIndex(-1);
            }, 500);

            return () => {
                clearTimeout(timer);
            };
        }
    }, [activity]);

    const addrBits = address.toString(2).padStart(16, '0').split('');
    const dataBits = data.toString(2).padStart(8, '0').split('');

    return (
        <div className="hardware-panel p-4 rounded-lg flex flex-col gap-6 w-full">
            <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-gray-500">System Bus Architecture</span>
                <div className="flex gap-4">
                    <div className="flex items-center gap-2">
                        <div className={clsx("w-2 h-2 rounded-full", active && activity?.type === 'WRITE' ? "bg-red-500 shadow-[0_0_8px_red]" : "bg-gray-900")} />
                        <span className="text-[10px] font-bold text-gray-600 uppercase">Write</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className={clsx("w-2 h-2 rounded-full", active && (activity?.type === 'READ' || activity?.type === 'FETCH') ? "bg-blue-500 shadow-[0_0_8px_blue]" : "bg-gray-900")} />
                        <span className="text-[10px] font-bold text-gray-600 uppercase">Read/Fetch</span>
                    </div>
                </div>
            </div>

            {/* Address Bus */}
            <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center px-1">
                    <span className="text-[10px] font-bold text-gray-400 uppercase">Address Bus (A15 - A0)</span>
                    <span className="text-[10px] font-mono text-gray-400 font-bold">{address.toString(16).toUpperCase().padStart(4, '0')}H</span>
                </div>
                <div className="grid grid-cols-16 gap-1 bg-black/40 p-2 rounded border border-gray-800">
                    {addrBits.map((bit, i) => (
                        <div key={i} className="flex flex-col items-center gap-1">
                            <div className={clsx(
                                "w-3 h-3 rounded-sm transition-all duration-75",
                                bit === '1' ? "bg-amber-500 shadow-[0_0_8px_amber]" : "bg-gray-950",
                                glowIndex === i && "ring-2 ring-white scale-125 z-10 bg-white shadow-[0_0_15px_white]"
                            )} />
                            <span className="text-[8px] font-mono text-gray-700">A{15 - i}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Data Bus */}
            <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center px-1">
                    <span className="text-[10px] font-bold text-gray-400 uppercase">Data Bus (D7 - D0)</span>
                    <span className="text-[10px] font-mono text-gray-400 font-bold">{data.toString(16).toUpperCase().padStart(2, '0')}H</span>
                </div>
                <div className="flex justify-center gap-4 bg-black/40 p-2 rounded border border-gray-800">
                    {dataBits.map((bit, i) => (
                        <div key={i} className="flex flex-col items-center gap-1">
                            <div className={clsx(
                                "w-4 h-4 rounded-full transition-all duration-75",
                                bit === '1' ? "bg-cyan-400 shadow-[0_0_10px_cyan]" : "bg-gray-950",
                                active && "scale-110"
                            )} />
                            <span className="text-[8px] font-mono text-gray-700">D{7 - i}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
