import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TradingViewTicker } from "@/components/TradingViewTicker";
import { TradingViewAnalysis } from "@/components/TradingViewAnalysis";
import { TradingViewChart } from "@/components/TradingViewChart";
import { SignalCard, type Signal } from "@/components/SignalCard";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, Activity, Shield, Zap, TrendingUp } from "lucide-react";

// Mock Data updated to Real Market Prices (Nov 2025)
// XAUUSD ~4158, GBPUSD ~1.3250, EURUSD ~1.1600
const SIGNALS: Signal[] = [
  {
    id: "1",
    pair: "XAUUSD",
    type: "SELL",
    entry: 4162.50,
    sl: 4170.00,
    tp1: 4155.00,
    tp2: 4148.00,
    tp3: 4140.00,
    status: "HIT_TP1",
    timestamp: "Hari Ini, 14:30 WIB",
    isPremium: true,
    notes: "Rejection di area supply H4 4165, potensi koreksi ke support daily."
  },
  {
    id: "2",
    pair: "GBPUSD",
    type: "BUY",
    entry: 1.32450,
    sl: 1.32150,
    tp1: 1.32750,
    tp2: 1.33000,
    tp3: 1.33500,
    status: "ACTIVE",
    timestamp: "Hari Ini, 10:15 WIB",
    isPremium: false,
    notes: "Breakout structure di M15, retest demand zone 1.3240."
  },
  {
    id: "3",
    pair: "XAUUSD",
    type: "BUY",
    entry: 4130.00,
    sl: 4120.00,
    tp1: 4140.00,
    tp2: 4150.00,
    tp3: 4160.00,
    status: "HIT_TP3",
    timestamp: "Kemarin, 20:00 WIB",
    isPremium: true,
    notes: "News impact CPI positif, momentum bullish kuat dari support 4125."
  },
  {
    id: "4",
    pair: "EURUSD",
    type: "SELL",
    entry: 1.16200,
    sl: 1.16500,
    tp1: 1.15900,
    tp2: 1.15600,
    tp3: 1.15200,
    status: "HIT_SL",
    timestamp: "Kemarin, 15:45 WIB",
    isPremium: false,
    notes: "Fakeout di resistance, namun trend berbalik arah."
  }
];

export default function Home() {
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
          <div className="mb-8 flex flex-col items-center justify-between gap-4 md:flex-row">
            <div>
              <h2 className="font-display text-2xl font-bold">Analisa Teknikal & Chart</h2>
              <p className="text-muted-foreground">Data real-time langsung dari market global.</p>
            </div>
          </div>
          
          <div className="grid gap-6 md:grid-cols-3">
            <div className="md:col-span-2 rounded-xl border border-white/10 bg-card/30 p-4 backdrop-blur-sm overflow-hidden">
               <TradingViewChart />
            </div>
            <div className="h-[400px] rounded-xl border border-white/10 bg-card/30 overflow-hidden">
               <TradingViewAnalysis symbol="OANDA:XAUUSD" />
            </div>
          </div>
        </section>

        {/* Live Signals Section */}
        <section id="signals" className="container mx-auto px-4 py-12">
          <div className="mb-12 flex flex-col items-center justify-between gap-4 md:flex-row">
            <div>
              <h2 className="mb-2 font-display text-3xl font-bold">Sinyal Premium</h2>
              <p className="text-muted-foreground">Setup high probability dengan Risk:Reward terjaga.</p>
            </div>
            
            <Tabs defaultValue="all" className="w-full md:w-auto">
              <TabsList className="grid w-full grid-cols-3 bg-card border border-white/10">
                <TabsTrigger value="all">Semua</TabsTrigger>
                <TabsTrigger value="gold">Gold (XAU)</TabsTrigger>
                <TabsTrigger value="forex">Forex</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {SIGNALS.map((signal) => (
              <SignalCard key={signal.id} signal={signal} />
            ))}
          </div>
        </section>

        {/* Pricing/Join CTA */}
        <section id="pricing" className="relative overflow-hidden bg-primary py-20">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-multiply"></div>
          <div className="container relative z-10 mx-auto px-4 text-center">
            <h2 className="mb-6 font-display text-4xl font-bold text-primary-foreground">
              Mulai Trading dengan Percaya Diri
            </h2>
            <p className="mb-8 mx-auto max-w-2xl text-primary-foreground/80 text-lg">
              Jangan biarkan emosi menguasai trading Anda. Ikuti rencana trading yang sudah teruji dan hasilkan profit konsisten bersama komunitas kami.
            </p>
            <button className="rounded-full bg-background px-8 py-4 font-display text-lg font-bold text-primary shadow-xl transition-transform hover:scale-105 hover:shadow-2xl">
              Gabung Premium Sekarang
            </button>
            <p className="mt-4 text-sm text-primary-foreground/60">
              *Disclaimer: Trading Forex & Gold memiliki risiko tinggi. Pastikan Anda memahami risiko sebelum memulai.
            </p>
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
                    GoldFX<span className="text-primary">Pro</span>
                  </span>
                </div>
                <p className="max-w-xs text-sm text-muted-foreground">
                  Platform sinyal trading terpercaya di Indonesia dengan analisa teknikal mendalam dan transparansi hasil.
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
              © 2025 GoldFX Pro. All rights reserved.
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
