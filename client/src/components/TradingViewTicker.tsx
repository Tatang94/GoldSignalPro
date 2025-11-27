import { useEffect, useRef, memo } from "react";

export const TradingViewTicker = memo(() => {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!container.current) return;
    
    // Prevent duplicate script injection
    if (container.current.querySelector("script")) return;

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = JSON.stringify({
      "symbols": [
        {
          "proName": "OANDA:XAUUSD",
          "title": "Gold / USD"
        },
        {
          "proName": "FX:EURUSD",
          "title": "EUR/USD"
        },
        {
          "proName": "FX:GBPUSD",
          "title": "GBP/USD"
        },
        {
          "proName": "FX:USDJPY",
          "title": "USD/JPY"
        },
        {
          "proName": "BITSTAMP:BTCUSD",
          "title": "Bitcoin"
        }
      ],
      "showSymbolLogo": true,
      "colorTheme": "dark",
      "isTransparent": true,
      "displayMode": "adaptive",
      "locale": "id"
    });

    container.current.appendChild(script);
  }, []);

  return (
    <div className="tradingview-widget-container w-full border-b border-white/5 bg-card/30 backdrop-blur-sm" ref={container}>
      <div className="tradingview-widget-container__widget"></div>
    </div>
  );
});

TradingViewTicker.displayName = "TradingViewTicker";
