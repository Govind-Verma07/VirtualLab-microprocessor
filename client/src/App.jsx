import React, { useState, useEffect, useCallback } from 'react';
import { Engine } from './engine';
import { PowerPanel } from './components/PowerPanel';
import { BusPanel } from './components/BusPanel';
import { RegisterPanel } from './components/RegisterPanel';
import { MemoryMonitor } from './components/MemoryMonitor';
import { ControlPanel } from './components/ControlPanel';
import { TraceConsole } from './components/TraceConsole';
import { ExperimentModule } from './components/ExperimentModule';
import { Keypad } from './components/Keypad';
import { HexDisplay } from './components/HexDisplay';
import { EducationalPopup } from './components/EducationalPopup';
import { EXPERIMENTS } from './data/experiments';
import { OPCODES } from './engine/decoder';
import { explainInstruction } from './engine/explainer';
import { clsx } from 'clsx';

function App() {
  const [engine] = useState(() => new Engine());
  const [state, setState] = useState('STANDBY');
  const [registers, setRegisters] = useState({ ...engine.registers });
  const [flags, setFlags] = useState({ ...engine.flags });
  const [activity, setActivity] = useState(null);
  const [selectedExp, setSelectedExp] = useState(EXPERIMENTS[0]);
  const [busAddress, setBusAddress] = useState(0);
  const [busData, setBusData] = useState(0);

  const [addrPointer, setAddrPointer] = useState(0x2000);
  const [dataAtPointer, setDataAtPointer] = useState(0);
  const [inputBuffer, setInputBuffer] = useState("");
  const [currentMode, setCurrentMode] = useState('IDLE');
  const [isShifted, setIsShifted] = useState(false);

  const [isEducationalMode, setIsEducationalMode] = useState(true);
  const [explanationData, setExplanationData] = useState(null);

  const updateUI = useCallback((tickMetadata = null) => {
    if (tickMetadata && tickMetadata.pcBefore !== undefined) {
      const pc = tickMetadata.pcBefore;
      const opcode = engine.memory.read(pc);
      const instr = OPCODES[opcode];
      if (instr && isEducationalMode) {
        const operands = [engine.memory.read(pc + 1), engine.memory.read(pc + 2)];
        const explanation = explainInstruction(
          instr,
          opcode,
          operands,
          tickMetadata.regsBefore,
          { registers: engine.registers, flags: engine.flags }
        );
        setExplanationData(explanation);
      }
    }

    setRegisters({ ...engine.registers });
    setFlags({ ...engine.flags });
    setState(engine.state);
    setAddrPointer(engine.addressPointer);
    setDataAtPointer(engine.memory.read(engine.addressPointer));
    setInputBuffer(engine.inputBuffer);
    setCurrentMode(engine.mode);
    setIsShifted(engine.isShifted);
  }, [engine, isEducationalMode]);

  useEffect(() => {
    engine.onUpdate = updateUI;
    engine.executor.onBusActivity = (addr, data, type) => {
      setActivity({ type: type.toUpperCase(), address: addr, data: data, timestamp: Date.now() });
      setBusAddress(addr);
      setBusData(data);
    };
    updateUI();
  }, [engine, updateUI]);

  useEffect(() => {
    if (state === 'HALTED') {
      const resultAddr = 0x2503;
      setTimeout(() => {
        const el = document.getElementById(`mem-${resultAddr}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 500);
    }
  }, [state]);

  const handlePower = () => {
    if (state === 'STANDBY') engine.powerOn();
    else engine.powerOff();
    setExplanationData(null);
    updateUI();
  };

  const handleKey = (key) => {
    engine.handleKey(key);
    updateUI();
  };

  const handleStep = () => {
    if (state === 'STANDBY') return;
    setExplanationData(null);
    engine.step();
  };

  const handleRun = () => {
    if (state === 'STANDBY') return;
    setExplanationData(null);
    engine.run((tick) => updateUI(tick), 3000, !isEducationalMode);
  };

  const handleStop = () => {
    engine.stop();
    setExplanationData(null);
    updateUI();
  };

  const handleToggleOption = (opt) => {
    const updatedExp = {
      ...selectedExp,
      options: selectedExp.options.map(o => ({ ...o, active: o.id === opt.id })),
      hexCodes: opt.hexCodes
    };
    setSelectedExp(updatedExp);
    engine.reset();
    engine.loadProgram({ address: 0x2000, data: opt.hexCodes });
    setExplanationData(null);
    updateUI();
  };

  let displayAddr = addrPointer;
  let displayData = dataAtPointer;

  if (state === 'RUNNING') {
    displayAddr = registers.PC;
    displayData = registers.A;
  } else if (state === 'HALTED') {
    displayAddr = 0x2503;
    displayData = engine.memory.read(0x2503);
  }

  return (
    <div className="min-h-screen bg-[#080808] p-4 text-gray-300 select-none font-sans relative">
      {explanationData && (
        <EducationalPopup
          data={explanationData}
          onClose={() => setExplanationData(null)}
          onNext={() => setExplanationData(null)}
        />
      )}

      <header className="max-w-7xl mx-auto mb-6 flex justify-between items-center border-b border-gray-900 pb-3">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tighter uppercase italic">
            ET-8085ADLDC <span className="text-red-600">Hardware Trainer</span>
          </h1>
          <p className="text-[9px] font-bold text-gray-600 tracking-widest uppercase">
            Microprocessor Virtual Lab • Physical Kit Emulation
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex bg-black/40 border border-gray-900 rounded-lg p-1 gap-1">
            <button
              onClick={() => setIsEducationalMode(false)}
              className={clsx("text-[9px] font-black px-3 py-1.5 rounded transition-all", !isEducationalMode ? "bg-cyan-600 text-white shadow-[0_0_10px_rgba(8,145,178,0.5)]" : "text-gray-700 hover:text-gray-500")}
            >FAST RUN</button>
            <button
              onClick={() => setIsEducationalMode(true)}
              className={clsx("text-[9px] font-black px-3 py-1.5 rounded transition-all", isEducationalMode ? "bg-amber-600 text-white shadow-[0_0_10px_rgba(217,119,6,0.5)]" : "text-gray-700 hover:text-gray-500")}
            >EDU MODE</button>
          </div>

          <div className="flex flex-col items-end">
            <span className="text-[10px] text-gray-500 font-bold uppercase">System Mode</span>
            <span className={clsx(
              "text-xs font-black px-2 py-0.5 rounded border",
              state === 'STANDBY' ? "border-gray-800 text-gray-700" :
                state === 'PROGRAM' ? "border-amber-900 text-amber-500 bg-amber-950/20" :
                  state === 'RUNNING' ? "border-green-900 text-green-500 bg-green-950/20 animate-pulse" :
                    "border-red-900 text-red-500 bg-red-950/20"
            )}>{state}</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-12 gap-6">
        <div className="col-span-8 flex flex-col gap-6">
          <div className="flex gap-6 items-start">
            <PowerPanel state={state} onPowerToggle={handlePower} onReset={() => engine.reset()} />
            <div className="flex-1 flex flex-col gap-4">
              <HexDisplay
                address={displayAddr}
                data={displayData}
                mode={currentMode}
                inputBuffer={inputBuffer}
              />
              <BusPanel address={busAddress} data={busData} activity={activity} />
            </div>
          </div>

          <div className="flex gap-6">
            <Keypad onKey={handleKey} isShifted={isShifted} />
            <div className="flex-1 flex flex-col gap-4">
              <RegisterPanel registers={registers} flags={flags} />
              <ControlPanel
                state={state}
                onStep={handleStep}
                onRun={handleRun}
                onStop={handleStop}
                onLoad={() => {
                  engine.reset();
                  engine.loadProgram({ address: 0x2000, data: selectedExp.hexCodes });
                  setExplanationData(null);
                  updateUI();
                }}
              />
            </div>
          </div>
        </div>

        <div className="col-span-4 flex flex-col gap-6">
          <div className="flex gap-2 items-center bg-black p-2 rounded border border-gray-900">
            <span className="text-[10px] font-bold text-gray-600 uppercase">Exp:</span>
            <select
              value={selectedExp.id}
              onChange={(e) => {
                setSelectedExp(EXPERIMENTS.find(x => x.id === parseInt(e.target.value)));
                setExplanationData(null);
              }}
              className="bg-transparent text-xs font-bold text-amber-500 focus:outline-none w-full"
            >
              {EXPERIMENTS.map(exp => (
                <option key={exp.id} value={exp.id}>{exp.id}. {exp.title}</option>
              ))}
            </select>
          </div>
          <MemoryMonitor
            memory={engine.memory}
            pc={registers.PC}
            onUpdateCell={(addr, val) => {
              engine.memory.write(addr, val);
              updateUI();
            }}
          />
          <ExperimentModule
            experiment={selectedExp}
            onToggleOption={handleToggleOption}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
