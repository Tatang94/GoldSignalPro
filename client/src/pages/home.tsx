import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TradingViewTicker } from "@/components/TradingViewTicker";
import { TradingViewAnalysis } from "@/components/TradingViewAnalysis";
import { TradingViewChart } from "@/components/TradingViewChart";
import { SignalCard } from "@/components/SignalCard";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, Activity, Shield, Zap, TrendingUp } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";

const PAIRS = [
  { symbol: "OANDA:XAUUSD", label: "Gold (XAU/USD)" },
  { symbol: "FX:EURUSD", label: "EUR/USD" },
  { symbol: "FX:GBPUSD", label: "GBP/USD" },
  { symbol: "FX:USDJPY", label: "USD/JPY" },
  { symbol: "FX:AUDUSD", label: "AUD/USD" },
  { symbol: "FX:NZDUSD", label: "NZD/USD" },
  { symbol: "FX:USDCAD", label: "USD/CAD" },
  { symbol: "FX:EURJPY", label: "EUR/JPY" },
  { symbol: "FX:GBPJPY", label: "GBP/JPY" },
  { symbol: "FX:EURGBP", label: "EUR/GBP" },
];

async function fetchSignals() {
  const response = await fetch("/api/signals");
  if (!response.ok) {
    throw new Error("Failed to fetch signals");
  }
  return response.json();
}

export default function Home() {
  const [category, setCategory] = useState("all");
  const { data: signals, isLoading } = useQuery({
    queryKey: ["signals"],
    queryFn: fetchSignals,
  });

  const filteredSignals = signals?.filter((signal: any) => {
    if (category === "gold") {
      return signal.pair === "XAUUSD";
    } else if (category === "forex") {
      return signal.pair !== "XAUUSD";
    }
    return true;
  }) || [];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      <Navbar />
      <TradingViewTicker />
      
      <main>
        <Hero />

        {/* Features Strip */}
        <div className="border-y border-white/5 bg-card/30 backdrop-blur-sm">
          <div className="container mx-auto flex flex-wrap justify-center gap-8 px-4 py-8 md:justify-between">
            {[
              { icon: Zap, title: "Eksekusi Cepat", desc: "Sinyal real-time tanpa delay" },
              { icon: Shield, title: "Risk Management", desc: "SL & TP yang terukur jelas" },
              { icon: BarChart, title: "Analisa Premium", desc: "Bukan sekedar angka entry" },
              { icon: Activity, title: "Support 24/5", desc: "Bimbingan selama market buka" },
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <feature.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm">{feature.title}</h3>
                  <p className="text-xs text-muted-foreground">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Market Analysis & Chart Section */}
        <section className="container mx-auto px-4 py-12">
          <div className="mb-8">
            <h2 className="font-display text-2xl font-bold">Analisa Teknikal & Chart</h2>
            <p className="text-muted-foreground">Data real-time langsung dari market global.</p>
          </div>
          
          <div className="grid gap-6 mb-12">
            <div className="rounded-xl border border-white/10 bg-card/30 p-4 backdrop-blur-sm overflow-hidden">
               <TradingViewChart />
            </div>
          </div>

          {/* Speedometer Grid */}
          <div className="mb-8">
            <h3 className="font-display text-lg font-bold mb-4">Technical Analysis - Semua Pair</h3>
          </div>
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {PAIRS.map((pair) => (
              <div key={pair.symbol} className="h-[300px] rounded-lg border border-white/10 bg-card/30 overflow-hidden">
                <div className="p-3 pb-0">
                  <h4 className="text-sm font-bold text-foreground">{pair.label}</h4>
                </div>
                <TradingViewAnalysis symbol={pair.symbol} height={260} />
              </div>
            ))}
          </div>
        </section>

        {/* Live Signals Section */}
        <section id="signals" className="container mx-auto px-4 py-12">
          <div className="mb-8">
            <h2 className="mb-2 font-display text-3xl font-bold">Sinyal Gratis</h2>
            <p className="text-muted-foreground mb-6">Setup high probability dengan Risk:Reward terjaga.</p>
            
            <Tabs value={category} onValueChange={setCategory} className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-card border border-white/10">
                <TabsTrigger value="all">Semua</TabsTrigger>
                <TabsTrigger value="gold">Gold (XAU)</TabsTrigger>
                <TabsTrigger value="forex">Forex</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {isLoading ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {[1, 2, 3, 4].map((i) => (
                <Skeleton key={i} className="h-[400px] rounded-lg" />
              ))}
            </div>
          ) : filteredSignals.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredSignals.map((signal: any) => (
                <SignalCard 
                  key={signal.id} 
                  signal={{
                    ...signal,
                    timestamp: new Date(signal.createdAt).toLocaleString('id-ID', {
                      dateStyle: 'short',
                      timeStyle: 'short'
                    }),
                    isPremium: false
                  }} 
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Tidak ada sinyal untuk kategori ini.</p>
            </div>
          )}
        </section>

        {/* Ad Space */}
        <section className="bg-card/50 py-8 border-y border-white/5 backdrop-blur-sm">
          <div className="container mx-auto px-4 flex justify-center">
            <a 
              href="https://one.exnessonelink.com/a/1xqj46kxlv" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full max-w-3xl rounded-lg border border-primary/50 bg-gradient-to-r from-primary/20 to-primary/10 hover:from-primary/30 hover:to-primary/20 transition-all duration-300 flex items-center justify-center text-foreground font-bold text-lg py-8 group"
              data-testid="link-trading-signup"
            >
              <div className="text-center space-y-2">
                <div className="text-primary group-hover:text-primary/80 transition-colors">✨ Daftar Sekarang ✨</div>
                <div className="text-base text-muted-foreground group-hover:text-foreground transition-colors">Daftar untuk dapat rabat</div>
              </div>
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 bg-card py-12">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 md:grid-cols-4">
              <div className="col-span-2">
                <div className="mb-4 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-primary-foreground">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <span className="font-display text-xl font-bold tracking-tight text-foreground">
                    WARUNG SIGNAL <span className="text-primary">FX</span>
                  </span>
                </div>
                <p className="max-w-xs text-sm text-muted-foreground">
                  Warung sinyal trading terpercaya di Indonesia dengan analisa teknikal mendalam dan transparansi hasil.
                </p>
              </div>
              
              <div>
                <h4 className="mb-4 font-bold text-foreground">Navigasi</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-primary">Beranda</a></li>
                  <li><a href="#" className="hover:text-primary">Sinyal Live</a></li>
                  <li><a href="#" className="hover:text-primary">Edukasi</a></li>
                  <li><a href="#" className="hover:text-primary">Testimoni</a></li>
                </ul>
              </div>

              <div>
                <h4 className="mb-4 font-bold text-foreground">Legal</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-primary">Disclaimer</a></li>
                  <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
                  <li><a href="#" className="hover:text-primary">Terms of Service</a></li>
                </ul>
              </div>
            </div>
            <div className="mt-12 border-t border-white/5 pt-8 text-center text-xs text-muted-foreground">
              © 2025 WARUNG SIGNAL FX. All rights reserved.
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
