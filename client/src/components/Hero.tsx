import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronRight, TrendingUp, ShieldCheck, Users } from "lucide-react";
import heroBg from "@assets/generated_images/dark_financial_trading_background_with_candlestick_patterns.png";

export function Hero() {
  return (
    <section className="relative min-h-[80vh] overflow-hidden flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Trading Background" 
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6 inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary backdrop-blur-sm">
              <span className="mr-2 flex h-2 w-2">
                <span className="absolute inline-flex h-2 w-2 animate-ping rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
              </span>
              Sinyal XAUUSD Live Sekarang
            </div>
            
            <h1 className="mb-6 font-display text-5xl font-bold tracking-tight text-foreground md:text-7xl">
              Profit Konsisten <br />
              <span className="text-gradient-gold">Tanpa Drama.</span>
            </h1>
            
            <p className="mb-8 text-lg text-muted-foreground md:text-xl leading-relaxed">
              Dapatkan sinyal Forex & Gold premium dengan analisa teknikal institusional. 
              Entry point presisi, SL terukur, dan TP realistis.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-base h-12 px-8">
                Lihat Sinyal Hari Ini
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 bg-white/5 text-foreground hover:bg-white/10 font-medium text-base h-12 px-8">
                Gabung Telegram Gratis
              </Button>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
              <div>
                <div className="text-3xl font-bold text-foreground font-mono">87%</div>
                <div className="text-sm text-muted-foreground">Akurasi Bulanan</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-foreground font-mono">2.5k+</div>
                <div className="text-sm text-muted-foreground">Active Traders</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-foreground font-mono">1:3</div>
                <div className="text-sm text-muted-foreground">Avg. Risk Reward</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
