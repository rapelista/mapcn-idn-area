"use client";

import { X, ShieldAlert, FileText, Users, TrendingUp } from "lucide-react";
import { cn } from "~/lib/utils";
import {
  getProvinceStats,
  CRIME_LEVEL_CONFIG,
  type ProvinceStats,
} from "../../data/province-stats";
import type { ProvinceFeature } from "./index";

// ─── Types ────────────────────────────────────────────────────────────────────

type ProvinceStatsPanelProps = {
  province: ProvinceFeature | null;
  onClose?: () => void;
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatNumber(n: number): string {
  return n.toLocaleString("id-ID");
}

// ─── Stat row ─────────────────────────────────────────────────────────────────

type StatRowProps = {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
};

function StatRow({ icon, label, value }: StatRowProps) {
  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-border/50 last:border-0">
      <span className="text-muted-foreground shrink-0">{icon}</span>
      <span className="text-sm text-muted-foreground flex-1">{label}</span>
      <span className="text-sm font-semibold tabular-nums text-right">{value}</span>
    </div>
  );
}

// ─── Panel ────────────────────────────────────────────────────────────────────

export function ProvinceStatsPanel({ province, onClose }: ProvinceStatsPanelProps) {
  if (!province) return null;

  const stats: ProvinceStats | null = getProvinceStats(province.properties.code);
  const provinceName = stats?.name ?? province.properties.name;
  const crimeConfig = stats ? CRIME_LEVEL_CONFIG[stats.crimeLevel] : null;

  return (
    <div
      className={cn(
        "absolute top-4 left-4 z-10",
        "w-72 rounded-xl border bg-background/95 backdrop-blur-md shadow-xl",
        "animate-in fade-in-0 zoom-in-95 slide-in-from-top-2 duration-200"
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2 px-4 pt-4 pb-3 border-b border-border/60">
        <div className="flex-1 min-w-0">
          <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium mb-0.5">
            Statistik Provinsi
          </p>
          <h2 className="text-base font-bold leading-tight truncate">{provinceName}</h2>
        </div>
        <button
          onClick={onClose}
          className="shrink-0 mt-0.5 rounded-md p-1 text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
          aria-label="Tutup"
        >
          <X size={15} />
        </button>
      </div>

      {/* Stats */}
      <div className="px-4 py-1">
        {stats ? (
          <>
            <StatRow
              icon={<FileText size={15} />}
              label="Jumlah Laporan Polisi"
              value={formatNumber(stats.policeReports)}
            />
            <StatRow
              icon={<ShieldAlert size={15} />}
              label="Tingkat Kriminalitas"
              value={
                <span
                  className={cn(
                    "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold",
                    crimeConfig?.bg,
                    crimeConfig?.color
                  )}
                >
                  {crimeConfig?.label}
                </span>
              }
            />
            <StatRow
              icon={<Users size={15} />}
              label="Populasi"
              value={formatNumber(stats.population)}
            />
            <StatRow
              icon={<TrendingUp size={15} />}
              label="Angka Kriminalitas / 100rb"
              value={formatNumber(stats.crimeRate)}
            />
          </>
        ) : (
          <p className="text-sm text-muted-foreground py-3 text-center">
            Data statistik tidak tersedia.
          </p>
        )}
      </div>

      {/* Footer note */}
      <div className="px-4 pb-3 pt-1">
        <p className="text-[10px] text-muted-foreground/60">
          * Data simulasi. Bukan data resmi.
        </p>
      </div>
    </div>
  );
}
