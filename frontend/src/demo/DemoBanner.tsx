import React, { useEffect, useState } from "react";
import { ArrowLeft, ExternalLink, Info, Monitor, RefreshCw, RotateCcw, Sparkles } from "lucide-react";
import { resetDemoState } from "./isDemo";
import {
  formatSnapshotAge,
  getPublicBriefcaseSnapshot,
  refreshPublicBriefcaseSnapshot,
  subscribePublicSnapshot,
  type PublicBriefcaseSnapshot,
} from "./publicSnapshot";

interface Props {
  compact?: boolean;
  onNavigateHash: (hash: string) => void;
  onOpenAbout?: () => void;
}

export const DemoBanner: React.FC<Props> = ({ compact = false, onNavigateHash, onOpenAbout }) => {
  const isStandaloneAlpha = import.meta.env.VITE_ALPHA_STANDALONE === "true";
  const isStandaloneBriefcase = import.meta.env.VITE_BRIEFCASE_STANDALONE === "true";
  const isStandalone = isStandaloneAlpha || isStandaloneBriefcase;
  const isSubpathDemo =
    typeof window !== "undefined" && window.location.pathname.startsWith("/demo");
  const [snapshot, setSnapshot] = useState<PublicBriefcaseSnapshot | null>(() =>
    isStandaloneBriefcase ? getPublicBriefcaseSnapshot() : null
  );
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (!isStandaloneBriefcase) return;
    setSnapshot(getPublicBriefcaseSnapshot());
    return subscribePublicSnapshot((next) => setSnapshot(next));
  }, [isStandaloneBriefcase]);

  const handleRefreshSnapshot = async () => {
    if (refreshing) return;
    setRefreshing(true);
    try {
      await refreshPublicBriefcaseSnapshot();
    } finally {
      setRefreshing(false);
    }
  };

  if (isStandaloneBriefcase) {
    return (
      <div className="shrink-0 border-b border-emerald-500/20 bg-gradient-to-r from-[#08131d] via-[#0c1a27] to-[#08131d] px-4 py-1.5 text-xs text-slate-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {snapshot ? (
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 font-bold tracking-wide text-[10px] shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              LIVE OSINT SNAPSHOT · {formatSnapshotAge(snapshot.generated_at).toUpperCase()}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/35 text-cyan-300 font-bold tracking-wide text-[10px] shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              PUBLIC OSINT EDITION
            </span>
          )}
          {!compact && (
            <span className="text-slate-400 truncate text-[11px]">
              Public feeds only · Always verify against primary sources
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => void handleRefreshSnapshot()}
            disabled={refreshing}
            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-emerald-500/12 hover:bg-emerald-500/22 border border-emerald-500/35 text-emerald-200 text-[11px] font-medium transition disabled:opacity-60"
            title="Fetch latest public OSINT snapshot"
          >
            <RefreshCw className={`w-3 h-3 ${refreshing ? "animate-spin" : ""}`} />
            <span>{refreshing ? "Refreshing…" : "Refresh"}</span>
          </button>
          {onOpenAbout && (
            <button
              type="button"
              onClick={onOpenAbout}
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-slate-200 text-[11px] font-medium transition"
            >
              <Info className="w-3 h-3 text-cyan-300" />
              <span>About &amp; Self-Host</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="shrink-0 border-b border-cyan-500/20 bg-gradient-to-r from-[#091426] via-[#0e1b33] to-[#091426] px-4 py-1.5 text-xs text-slate-200 flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-2 min-w-0">
        {isSubpathDemo && (
          <a
            href="/"
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-slate-200 transition shrink-0"
            title="Back to home page"
          >
            <ArrowLeft className="w-3 h-3" />
            Home
          </a>
        )}
        {snapshot && isStandaloneBriefcase ? (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 font-bold tracking-wide text-[10px] shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            LIVE OSINT SNAPSHOT · {formatSnapshotAge(snapshot.generated_at).toUpperCase()}
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/35 text-cyan-300 font-bold tracking-wide text-[10px] shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            {isStandaloneAlpha ? "ALPHA DEMO" : isStandaloneBriefcase ? "BRIEFCASE DEMO" : "LIVE BROWSER DEMO"}
          </span>
        )}
        {!compact && (
          <span className="text-slate-300 truncate">
            {isStandaloneAlpha ? (
              <>
                Alpha runs locally in your browser (state saved to{" "}
                <code className="text-cyan-300 font-mono text-[11px]">localStorage</code>). Self-host{" "}
                <a
                  href="https://github.com/dkokoska/alpha-two"
                  target="_blank"
                  rel="noreferrer"
                  className="text-cyan-300 hover:text-cyan-200 underline underline-offset-2 font-semibold inline-flex items-center gap-0.5"
                >
                  dkokoska/alpha-two
                  <ExternalLink className="w-3 h-3" />
                </a>{" "}
                for SQLite persistence, Ollama/Gemini AI, and live market &amp; SEC feeds.
              </>
            ) : isStandaloneBriefcase ? (
              <>
                {snapshot ? "Public OSINT snapshot · local " : "Browser demo ("}
                <code className="text-cyan-300 font-mono text-[11px]">localStorage</code>
                {snapshot ? ". Self-host " : "). Self-host "}
                <a
                  href="https://github.com/dkokoska/briefcase"
                  target="_blank"
                  rel="noreferrer"
                  className="text-cyan-300 hover:text-cyan-200 underline underline-offset-2 font-semibold inline-flex items-center gap-0.5"
                >
                  dkokoska/briefcase
                  <ExternalLink className="w-3 h-3" />
                </a>{" "}
                for SQLite, AI &amp; watchlists.
              </>
            ) : (
              <>
                All 9 apps run locally in your browser (progress saved to{" "}
                <code className="text-cyan-300 font-mono text-[11px]">localStorage</code>). Self-host{" "}
                <a
                  href="https://github.com/dkokoska/credenza"
                  target="_blank"
                  rel="noreferrer"
                  className="text-cyan-300 hover:text-cyan-200 underline underline-offset-2 font-semibold inline-flex items-center gap-0.5"
                >
                  dkokoska/credenza
                  <ExternalLink className="w-3 h-3" />
                </a>{" "}
                for SQLite persistence, Ollama/Gemini AI, live market/OSINT feeds &amp; local media/hardware control.
              </>
            )}
          </span>
        )}
      </div>

      <div className="flex items-center gap-1.5 flex-wrap">
        <button
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent("metis:toggle-drawer"))}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-violet-500/15 hover:bg-violet-500/25 border border-violet-500/35 text-violet-200 transition"
        >
          <Sparkles className="w-3 h-3" />
          Ask Metis
        </button>
        {!compact && !isStandalone && (
          <button
            type="button"
            onClick={() => onNavigateHash("#/companion")}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-slate-200 transition"
          >
            <Monitor className="w-3 h-3" />
            Companion Deck
          </button>
        )}
        <button
          type="button"
          onClick={resetDemoState}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-amber-200 transition"
          title="Restore all synthetic demo data back to defaults"
        >
          <RotateCcw className="w-3 h-3" />
          Reset Demo
        </button>
      </div>
    </div>
  );
};
