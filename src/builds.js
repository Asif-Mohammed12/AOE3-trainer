// French Strategies
export const frenchFF = [
  { time: 0, action: "Queue 1 Villager, build House with 2 vills" },
  { time: 30, action: "Send 3 villagers to food" },
  { time: 60, action: "Ship 3 Villagers" },
  { time: 120, action: "Age up with Quartermaster" },
  { time: 300, action: "Build Trading Post if wood available" }
];

export const frenchCuirassierRush = [
  { time: 0, action: "Queue Villager, build House" },
  { time: 30, action: "Send 4 villagers to food" },
  { time: 60, action: "Ship 3 Villagers" },
  { time: 120, action: "Age up with Military Drums" },
  { time: 180, action: "Build Stable" },
  { time: 240, action: "Train Cuirassiers" }
];

// British Strategies
export const britishManorBoom = [
  { time: 0, action: "Queue 1 Villager, build Manor" },
  { time: 40, action: "Send 3 villagers to food" },
  { time: 60, action: "Ship 3 Villagers" },
  { time: 180, action: "Build 2 more Manors" }
];

export const britishLongbowRush = [
  { time: 0, action: "Queue Villager, build Manor" },
  { time: 30, action: "Send 3 villagers to food" },
  { time: 60, action: "Ship 3 Villagers" },
  { time: 120, action: "Age up with Royal Guard" },
  { time: 180, action: "Build Barracks" },
  { time: 240, action: "Train Longbowmen" }
];

// Dutch Strategies
export const dutchBankBoom = [
  { time: 0, action: "Queue Settler, build Bank" },
  { time: 30, action: "Send 3 settlers to coin" },
  { time: 60, action: "Ship 3 Settlers" },
  { time: 120, action: "Build second Bank" },
  { time: 180, action: "Age up with Church" }
];

// Japan Strategies
export const japaneseIsolationist = [
  { time: 0, action: "Gather crates, build 2 Shrines" },
  { time: 30, action: "Ship 2 Villagers" },
  { time: 150, action: "Age up with Torii Gate (800 food)" },

  // Transition
  { time: 170, action: "Put 6–8 Villagers on wood (Consulate + Market if wood)" },

  // Age II (~4:30)
  { time: 270, action: "Arrive Colonial Age → Ship 5 Shrines" },
  { time: 280, action: "Build Barracks (defensive if rushed, forward if safe)" },
  { time: 290, action: "Start Ashigaru production (2–4 Villagers coin, rest food)" },

  // Export setup
  { time: 310, action: "Ship Diplomatic Intrigue (300 export)" },
  { time: 320, action: "Ally Japanese Isolationists (cheaper relations)" },
  { time: 330, action: "Train first batch of Shinobi" },
  { time: 340, action: "Queue Military Wagon (100 export) OR more Shinobi if pressured" },

  // Push timing
  { time: 360, action: "Ship Daimyo" },
  { time: 380, action: "Train Naginata with Daimyo (pause Ashigaru if needed)" },
  { time: 390, action: "Set military shipment point to Daimyo (receive units at front)" },

  // Shipments & fight
  { time: 400, action: "Ship 5 Ashigaru" },
  { time: 430, action: "Ship 5 Ashigaru again" },
  { time: 440, action: "Push opponent (don't throw mass)" },

  // Mid-game options (~8:00+)
  { time: 480, action: "If strong damage → continue pressure or age up" },
  { time: 480, action: "If little damage → eco boom with Shrines + Market" },
  { time: 480, action: "If pressured → train more Shinobi + Daimyo retreat micro" }
];
