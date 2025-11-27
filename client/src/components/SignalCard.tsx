import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export interface Signal {
  id: string;
  pair: string;
  type: 'BUY' | 'SELL';
  entry: number;
  sl: number;
  tp1: number;
  tp2: number;
  tp3: number;
  status: 'ACTIVE' | 'HIT_TP1' | 'HIT_TP2' | 'HIT_TP3' | 'HIT_SL' | 'CLOSED';
  timestamp: string;
  isPremium: boolean;
  notes?: string;
}

interface SignalCardProps {
  signal: Signal;
}

export function SignalCard({ signal }: SignalCardProps) {
  const isBuy = signal.type === 'BUY';
  const typeColor = isBuy ? "text-[var(--color-success)]" : "text-[var(--color-destructive)]";
  const typeBg = isBuy ? "bg-[var(--color-success)]/10" : "bg-[var(--color-destructive)]/10";
  const typeBorder = isBuy ? "border-[var(--color-success)]/20" : "border-[var(--color-destructive)]/20";

  const getStatusBadge = (status: string) => {
    if (status.includes('HIT_TP')) return <Badge className="bg-[var(--color-success)] text-white hover:bg-[var(--color-success)]">PROFIT {status.replace('HIT_', '')}</Badge>;
    if (status === 'HIT_SL') return <Badge variant="destructive">LOSS HIT SL</Badge>;
    if (status === 'CLOSED') return <Badge variant="secondary">CLOSED</Badge>;
    return <Badge variant="outline" className="animate-pulse border-primary text-primary">ACTIVE</Badge>;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <Card className="h-full overflow-hidden border-white/5 bg-card/50 backdrop-blur-sm transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
        <CardHeader className="flex flex-row items-center justify-between border-b border-white/5 pb-4">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <h3 className="font-display text-xl font-bold text-foreground">{signal.pair}</h3>
              {signal.isPremium && (
                <Badge variant="secondary" className="bg-gradient-to-r from-amber-500/20 to-yellow-500/20 text-amber-400 border-amber-500/30 text-[10px] px-1.5 py-0">
                  VIP
                </Badge>
              )}
            </div>
            <span className="text-xs text-muted-foreground font-mono">{signal.timestamp}</span>
          </div>
          {getStatusBadge(signal.status)}
        </CardHeader>
        
        <CardContent className="pt-6">
          <div className="mb-6 flex items-center justify-between">
            <div className={cn("flex flex-col items-center rounded-lg border px-4 py-2", typeBg, typeBorder)}>
              <span className={cn("text-sm font-bold", typeColor)}>{signal.type}</span>
              <span className="font-mono text-lg font-bold text-foreground">@{signal.entry}</span>
            </div>
            
            <div className="text-right">
              <div className="text-xs text-muted-foreground mb-1">Stop Loss</div>
              <span className="font-mono text-sm font-bold text-[var(--color-destructive)]">{signal.sl}</span>
            </div>
          </div>

          <div className="space-y-3">
            {[
              { label: 'TP 1', val: signal.tp1, hit: ['HIT_TP1', 'HIT_TP2', 'HIT_TP3'].includes(signal.status) },
              { label: 'TP 2', val: signal.tp2, hit: ['HIT_TP2', 'HIT_TP3'].includes(signal.status) },
              { label: 'TP 3', val: signal.tp3, hit: ['HIT_TP3'].includes(signal.status) },
            ].map((tp, i) => (
              <div key={i} className={cn(
                "flex items-center justify-between rounded p-2 text-sm transition-colors",
                tp.hit ? "bg-[var(--color-success)]/20 text-[var(--color-success)]" : "bg-white/5 text-muted-foreground"
              )}>
                <div className="flex items-center gap-2">
                  {tp.hit ? <CheckCircle2 className="h-4 w-4" /> : <div className="h-4 w-4 rounded-full border border-white/20" />}
                  <span className="font-medium">{tp.label}</span>
                </div>
                <span className={cn("font-mono font-bold", tp.hit ? "text-[var(--color-success)]" : "text-foreground")}>
                  {tp.val}
                </span>
              </div>
            ))}
          </div>

          {signal.notes && (
            <div className="mt-4 rounded border border-white/10 bg-white/5 p-3">
              <p className="text-xs text-muted-foreground italic">"{signal.notes}"</p>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
