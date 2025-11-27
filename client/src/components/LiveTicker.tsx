import { useEffect, useState } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface Price {
  pair: string;
  value: number;
  change: number;
}

const INITIAL_PRICES = [
  { pair: "XAUUSD", value: 4158.20, change: 0.45 },
  { pair: "EURUSD", value: 1.1600, change: -0.02 },
  { pair: "GBPUSD", value: 1.3250, change: 0.08 },
  { pair: "USDJPY", value: 148.50, change: -0.15 },
  { pair: "BTCUSD", value: 89500.00, change: 2.5 },
  { pair: "ETHUSD", value: 4200.00, change: 1.8 },
];

export function LiveTicker() {
  const [prices, setPrices] = useState<Price[]>(INITIAL_PRICES);

  useEffect(() => {
    const interval = setInterval(() => {
      setPrices((currentPrices) =>
        currentPrices.map((p) => {
          const volatility = p.pair.includes("USD") && !p.pair.includes("BTC") ? 0.0005 : 0.5;
          const change = (Math.random() - 0.5) * volatility;
          const newValue = p.value + change;
          
          // Keep changes small and realistic
          return {
            ...p,
            value: Number(newValue.toFixed(p.pair.includes("JPY") || p.pair.includes("XAU") ? 2 : 5)),
            change: p.change + (Math.random() - 0.5) * 0.01,
          };
        })
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full overflow-hidden bg-card/50 border-b border-white/5 backdrop-blur-sm py-2">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...prices, ...prices].map((price, i) => (
          <div key={`${price.pair}-${i}`} className="mx-6 flex items-center gap-2">
            <span className="font-bold text-sm text-muted-foreground">{price.pair}</span>
            <span className="font-mono font-bold text-foreground">
              {price.value.toLocaleString('en-US', { minimumFractionDigits: price.pair.includes("JPY") || price.pair.includes("XAU") ? 2 : 5 })}
            </span>
            <div className={cn("flex items-center text-xs", price.change >= 0 ? "text-[var(--color-success)]" : "text-[var(--color-destructive)]")}>
              {price.change >= 0 ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
              {Math.abs(price.change).toFixed(2)}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
