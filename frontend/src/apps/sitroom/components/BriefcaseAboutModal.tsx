import { useState } from "react";
import { Check, Copy, ExternalLink, Globe2, Server, ShieldCheck, X } from "lucide-react";

const DOCKER_CMD =
  "docker run -d --name briefcase -p 8086:8086 -v briefcase_data:/data ghcr.io/dkokoska/briefcase:latest";

export function BriefcaseAboutModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(DOCKER_CMD);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0d1424] p-5 shadow-2xl"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-bold text-white">IntelBriefs · Public vs. Self-Hosted Edition</h2>
              <span className="rounded-md border border-emerald-500/35 bg-emerald-500/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                intelbriefs.com
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Powered by open-source Briefcase · Public feeds only, always verify against primary sources.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close About and Self-Host"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-emerald-500/30 bg-slate-950/70 p-4 space-y-2.5">
            <div className="flex items-center gap-2">
              <Globe2 className="h-4 w-4 text-emerald-300" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-200">
                Public Live Edition
              </h3>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-300">
              <li>• Live OSINT Command Map &amp; 7 active theaters</li>
              <li>• Homeland Watch, CISA KEV &amp; Federal Register docs</li>
              <li>• Physical hazards, space weather &amp; outage alerts</li>
              <li>• Market proxies &amp; prediction market snapshots</li>
              <li>• Dossiers work as a browser-local scratchpad (<span className="font-mono text-slate-200">localStorage</span>)</li>
            </ul>
            <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-2.5 text-[11px] leading-relaxed text-emerald-100">
              <div className="flex items-center gap-1.5 font-semibold text-emerald-200">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                Read-Only Public Snapshot
              </div>
              <p className="mt-1 text-slate-300">
                Zero accounts, zero tracking, and no API keys required. Click <strong>Refresh</strong> anytime to pull the latest published snapshot.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-rose-500/30 bg-slate-950/70 p-4 space-y-2.5">
            <div className="flex items-center gap-2">
              <Server className="h-4 w-4 text-rose-300" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-rose-200">
                Self-Hosted Briefcase (GitHub)
              </h3>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-300">
              <li>• Local Ollama / Gemini AI brief synthesis</li>
              <li>• Metis Assistant &amp; Whisper research agent</li>
              <li>• Custom RSS feeds, watch rules &amp; keyword alerts</li>
              <li>• Persistent SQLite database &amp; private dossiers</li>
              <li>• Optional Telegram / email morning briefings</li>
            </ul>
            <div className="rounded-xl border border-rose-500/25 bg-rose-500/10 p-2.5 text-[11px] leading-relaxed text-rose-100">
              Runs cleanly with one Docker command or <span className="font-mono">./start-briefcase.sh</span> on Linux, macOS, or Windows.
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/80 p-3">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-slate-300">Docker Quickstart</span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-900 px-2 py-0.5 text-[10.5px] font-medium text-slate-300 hover:border-slate-500 hover:text-white"
            >
              {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
          <code className="block overflow-x-auto rounded-lg bg-black/50 px-2.5 py-2 font-mono text-[11px] text-emerald-200">
            {DOCKER_CMD}
          </code>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-end gap-2">
          <a
            href="https://github.com/dkokoska/briefcase"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3.5 py-2 text-xs font-semibold text-emerald-100 hover:bg-emerald-500/25"
          >
            <span>View on GitHub</span>
            <ExternalLink className="h-3.5 w-3.5 text-emerald-300" />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[38px] rounded-xl border border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
