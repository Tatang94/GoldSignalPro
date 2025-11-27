import { useEffect, useRef, memo } from "react";

interface TradingViewWidgetProps {
  symbol?: string;
  height?: number;
}

export const TradingViewAnalysis = memo(({ symbol = "OANDA:XAUUSD", height = 400 }: TradingViewWidgetProps) => {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!container.current) return;
    
    // Clear previous content to handle prop changes safely
    container.current.innerHTML = "";

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-technical-analysis.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = JSON.stringify({
      "interval": "1m",
      "width": "100%",
      "isTransparent": true,
      "height": height,
      "symbol": symbol,
      "showIntervalTabs": true,
      "displayMode": "single",
      "locale": "id",
      "colorTheme": "dark"
    });

    container.current.appendChild(script);
  }, [symbol, height]);

  return (
    <div className="tradingview-widget-container h-full w-full rounded-lg border border-white/5 bg-card/30 p-4 backdrop-blur-sm" ref={container}>
      <div className="tradingview-widget-container__widget"></div>
    </div>
  );
});

TradingViewAnalysis.displayName = "TradingViewAnalysis";
