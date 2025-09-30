import { useState, useEffect, useCallback } from "react";
import { 
  frenchFF, 
  frenchCuirassierRush,
  britishManorBoom, 
  britishLongbowRush,
  dutchBankBoom,
  japaneseIsolationist 
} from "./builds";
import japanRushDeck from "./decks/japan-rush-deck.png";

const VILLAGER_SPAWN_TIME = 25; // seconds
const spawnAlert = new Audio('/spawn-alert.mp3'); // Add a sound file to public folder

const builds = {
  "French - Fast Fortress": frenchFF,
  "French - Cuirassier Rush": frenchCuirassierRush,
  "British - Manor Boom": britishManorBoom,
  "British - Longbow Rush": britishLongbowRush,
  "Dutch - Bank Boom": dutchBankBoom,
  "Japanese - Isolationist": japaneseIsolationist
};

const buildDecks = {
  "Japanese - Isolationist": japanRushDeck
};

export default function App() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const [build, setBuild] = useState("French - Fast Fortress");
  const [completedSteps, setCompletedSteps] = useState(new Set());
  const [villagerTimer, setVillagerTimer] = useState(VILLAGER_SPAWN_TIME);
  const [villagerTimerEnabled, setVillagerTimerEnabled] = useState(false);

  const toggleStep = (stepTime) => {
    setCompletedSteps(prev => {
      const newSet = new Set(prev);
      if (newSet.has(stepTime)) {
        newSet.delete(stepTime);
      } else {
        newSet.add(stepTime);
      }
      return newSet;
    });
  };

  useEffect(() => {
    let timer;
    if (running) {
      timer = setInterval(() => setTime((t) => t + 1), 1000);
    }
    return () => clearInterval(timer);
  }, [running]);

  useEffect(() => {
    let timer;
    if (running && villagerTimerEnabled) {
      timer = setInterval(() => {
        setVillagerTimer(prev => {
          if (prev <= 1) {
            spawnAlert.play().catch(() => {}); // Play alert sound
            return VILLAGER_SPAWN_TIME;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [running, villagerTimerEnabled]);

  const steps = builds[build];
  const currentStep = steps.findLast((s) => s.time <= time);

  const toggleVillagerTimer = useCallback(() => {
    setVillagerTimerEnabled(prev => !prev);
    setVillagerTimer(VILLAGER_SPAWN_TIME);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="container mx-auto p-6 max-w-5xl">
        <h1 className="text-4xl mb-8 font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
          AOE3 Build Trainer
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="space-y-4">
            <select
              value={build}
              onChange={(e) => { setBuild(e.target.value); setTime(0); setRunning(false); setCompletedSteps(new Set()); }}
              className="w-full p-3 rounded-lg bg-gray-800/50 text-white border border-gray-700 hover:border-blue-500 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {Object.keys(builds).map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>

            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg border border-gray-700 shadow-xl">
              <div className="flex items-center justify-between space-x-4">
                <p className="text-3xl font-mono text-blue-400">⏱ {time}s</p>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setRunning(!running)}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg transition-all transform hover:scale-105 active:scale-95 shadow-lg"
                  >
                    {running ? "Pause" : "Start"}
                  </button>
                  <button
                    onClick={() => { setTime(0); setRunning(false); setCompletedSteps(new Set()); }}
                    className="px-6 py-3 bg-red-600 hover:bg-red-500 rounded-lg transition-all transform hover:scale-105 active:scale-95 shadow-lg"
                  >
                    Reset
                  </button>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={toggleVillagerTimer}
                      className={`px-4 py-3 rounded-lg transition-all transform hover:scale-105 active:scale-95 shadow-lg ${
                        villagerTimerEnabled ? 'bg-green-600 hover:bg-green-500' : 'bg-gray-600 hover:bg-gray-500'
                      }`}
                    >
                      👨‍🌾 {villagerTimerEnabled ? 'ON' : 'OFF'}
                    </button>
                    {villagerTimerEnabled && (
                      <span className={`text-xl font-mono ${villagerTimer <= 5 ? 'text-red-400 animate-pulse' : 'text-gray-400'}`}>
                        {villagerTimer}s
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg border border-gray-700 shadow-xl">
              <h2 className="text-xl mb-3 font-bold text-blue-400">Current Task</h2>
              <p className="text-yellow-400 text-lg font-medium">{currentStep?.action}</p>
            </div>
          </div>

          <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg border border-gray-700 shadow-xl">
            <h2 className="text-xl mb-4 font-bold text-blue-400">Build Order Checklist</h2>
            <ul className="space-y-2 max-h-[400px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
              {steps.map((s, i) => (
                <li
                  key={i}
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-700/50 cursor-pointer transition-colors"
                  onClick={() => toggleStep(s.time)}
                >
                  <input
                    type="checkbox"
                    checked={completedSteps.has(s.time)}
                    onChange={() => toggleStep(s.time)}
                    className="w-5 h-5 rounded border-gray-600 text-blue-500 focus:ring-blue-500 transition-colors"
                  />
                  <span className={`flex-1 ${completedSteps.has(s.time) ? 'line-through text-green-400' : 'text-gray-300'}`}>
                    {s.time}s → {s.action}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg border border-gray-700 shadow-xl">
            <h2 className="text-xl mb-4 font-bold">Market Upgrades</h2>
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2 border border-gray-700 rounded">
                <h3 className="font-bold">Food</h3>
                <div className="space-y-1">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    Hunting Dogs
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    Steel Traps
                  </label>
                </div>
              </div>
              <div className="p-2 border border-gray-700 rounded">
                <h3 className="font-bold">Wood</h3>
                <div className="space-y-1">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    Steel Axe
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg border border-gray-700 shadow-xl">
            <h2 className="text-xl mb-4 font-bold">Card Shipments</h2>
            <ol className="list-decimal list-inside space-y-2">
              {steps
                .filter(s => s.action.includes("Ship"))
                .map((s, i) => (
                  <li key={i} className="text-gray-300">
                    {s.action.replace("Ship", "").trim()}
                  </li>
                ))}
            </ol>
          </div>
        </div>

        {buildDecks[build] && (
          <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg border border-gray-700 shadow-xl mt-6">
            <h2 className="text-xl mb-4 font-bold text-blue-400">Recommended Deck</h2>
            <img 
              src={buildDecks[build]} 
              alt={`Deck for ${build}`} 
              className="w-full rounded-lg shadow-2xl hover:scale-105 transition-transform duration-300 cursor-pointer"
              onClick={(e) => {
                window.open(e.target.src, '_blank');
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}