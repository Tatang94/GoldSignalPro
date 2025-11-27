import { useEffect, useRef, memo } from "react";

export const TradingViewChart = memo(() => {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!container.current) return;
    if (container.current.querySelector("script")) return;

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = JSON.stringify({
      "symbol": "OANDA:XAUUSD",
      "width": "100%",
      "height": "100%",
      "locale": "id",
      "dateRange": "1D",
      "colorTheme": "dark",
      "isTransparent": true,
      "autosize": true,
      "largeChartUrl": ""
    });

    container.current.appendChild(script);
  }, []);

  return (
    <div className="tradingview-widget-container h-[300px] w-full lg:h-[400px]" ref={container}>
      <div className="tradingview-widget-container__widget h-full w-full"></div>
    </div>
  );
});

TradingViewChart.displayName = "TradingViewChart";
