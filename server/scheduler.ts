import cron from "node-cron";
import { storage } from "./storage";

const PAIRS = [
  "XAUUSD", "EURUSD", "GBPUSD", "USDJPY", "AUDUSD", 
  "NZDUSD", "USDCAD", "EURJPY", "GBPJPY", "EURGBP"
];

const STATUSES = ["ACTIVE", "HIT_TP1", "HIT_TP2", "HIT_TP3", "HIT_SL", "CLOSED"];

function generateRandomSignal() {
  const pair = PAIRS[Math.floor(Math.random() * PAIRS.length)];
  const type = Math.random() > 0.5 ? "BUY" : "SELL";
  const basePrice = Math.random() * 100 + 0.5;
  const entry = Number((basePrice).toFixed(5));
  
  const slDistance = basePrice * 0.002;
  const tpDistance = basePrice * 0.004;
  
  const sl = type === "BUY" 
    ? Number((entry - slDistance).toFixed(5))
    : Number((entry + slDistance).toFixed(5));
  
  const tp1 = type === "BUY"
    ? Number((entry + tpDistance).toFixed(5))
    : Number((entry - tpDistance).toFixed(5));
  
  const tp2 = type === "BUY"
    ? Number((entry + tpDistance * 2).toFixed(5))
    : Number((entry - tpDistance * 2).toFixed(5));
  
  const tp3 = type === "BUY"
    ? Number((entry + tpDistance * 3).toFixed(5))
    : Number((entry - tpDistance * 3).toFixed(5));

  const notes = [
    "Setup high probability dengan struktur teknikal jelas",
    "Entry dari area support/resistance yang teruji",
    "Momentum positif dengan volume confirmation",
    "Breakout dari key level dengan risk:reward 1:3",
    "Pullback ke moving average, setup reversal potensial"
  ];

  return {
    pair,
    type,
    entry,
    sl,
    tp1,
    tp2,
    tp3,
    status: STATUSES[Math.floor(Math.random() * STATUSES.length)],
    notes: notes[Math.floor(Math.random() * notes.length)],
  };
}

export function initScheduler() {
  // Run at 00:00 (midnight) every day
  cron.schedule("0 0 * * *", async () => {
    console.log("[Scheduler] Running daily signal generation...");
    
    try {
      // Generate 3-5 new signals per day
      const count = Math.floor(Math.random() * 3) + 3;
      
      for (let i = 0; i < count; i++) {
        const signal = generateRandomSignal();
        await storage.createSignal(signal);
        console.log(`[Scheduler] Created signal: ${signal.pair} ${signal.type}`);
      }
      
      console.log(`[Scheduler] Generated ${count} new signals`);
    } catch (error) {
      console.error("[Scheduler] Error generating signals:", error);
    }
  });

  console.log("[Scheduler] Daily signal scheduler initialized");
}
