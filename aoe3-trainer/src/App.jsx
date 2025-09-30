import { useState, useEffect } from "react";
import { frenchFF, britishManorBoom } from "./builds";

const builds = {
  "French FF": frenchFF,
  "British Manor Boom": britishManorBoom
};

export default function App() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const [build, setBuild] = useState("French FF");

  useEffect(() => {
    let timer;
    if (running) {
      timer = setInterval(() => setTime((t) => t + 1), 1000);
    }
    return () => clearInterval(timer);
  }, [running]);

  const steps = builds[build];
  const currentStep = steps.findLast((s) => s.time <= time);

  return (
    <div className="p-6 font-sans bg-gray-900 text-white min-h-screen">
      <h1 className="text-2xl mb-4">AOE3 Build Trainer</h1>

      <select
        value={build}
        onChange={(e) => { setBuild(e.target.value); setTime(0); setRunning(false); }}
        className="mb-4 p-2 rounded text-black"
      >
        {Object.keys(builds).map((b) => (
          <option key={b}>{b}</option>
        ))}
      </select>

      <div className="mb-4">
        <p className="text-lg">⏱ {time}s</p>
        <button
          onClick={() => setRunning(!running)}
          className="px-4 py-2 bg-blue-600 rounded mr-2"
        >
          {running ? "Pause" : "Start"}
        </button>
        <button
          onClick={() => { setTime(0); setRunning(false); }}
          className="px-4 py-2 bg-red-600 rounded"
        >
          Reset
        </button>
      </div>

      <div className="bg-gray-800 p-4 rounded mb-4">
        <h2 className="text-xl">Current Step</h2>
        <p className="text-yellow-400">{currentStep?.action}</p>
      </div>

      <div>
        <h2 className="text-xl">All Steps</h2>
        <ul className="list-disc ml-5">
          {steps.map((s, i) => (
            <li
              key={i}
              className={time >= s.time ? "text-green-400" : "text-gray-400"}
            >
              {s.time}s → {s.action}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}