import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Check, X, FilmStrip, Clock } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";

const LOG_LINES = [
  { time: "00:00", msg: "Initializing render pipeline...", level: "info" },
  { time: "00:01", msg: "Loading project assets (5 layers)", level: "info" },
  { time: "00:02", msg: "Compiling composition...", level: "info" },
  { time: "00:03", msg: "Rendering frame 0/450", level: "info" },
  { time: "00:04", msg: "Applying transitions & effects", level: "info" },
  { time: "00:06", msg: "Encoding video stream (H.264)", level: "info" },
  { time: "00:08", msg: "Mixing audio track", level: "info" },
  { time: "00:10", msg: "Finalizing output...", level: "info" },
  { time: "00:11", msg: "Render complete!", level: "success" },
];

export default function MockRenderModal({
  open,
  onClose,
  projectName,
}: {
  open: boolean;
  onClose: () => void;
  projectName: string;
}) {
  const [progress, setProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);
  const [phase, setPhase] = useState<"rendering" | "complete">("rendering");

  const reset = useCallback(() => {
    setProgress(0);
    setLogIndex(0);
    setPhase("rendering");
  }, []);

  useEffect(() => {
    if (!open) return;
    reset();

    const progressInterval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return p + Math.random() * 8 + 2;
      });
    }, 200);

    const logInterval = setInterval(() => {
      setLogIndex((i) => {
        if (i >= LOG_LINES.length - 1) {
          clearInterval(logInterval);
          return i;
        }
        return i + 1;
      });
    }, 1200);

    const completeTimeout = setTimeout(() => {
      setPhase("complete");
    }, 12000);

    return () => {
      clearInterval(progressInterval);
      clearInterval(logInterval);
      clearTimeout(completeTimeout);
    };
  }, [open, reset]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="w-full max-w-lg rounded-2xl border border-border/50 glass-panel overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-border/50">
              <div className="flex items-center gap-3">
                <div className="size-9 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center">
                  <FilmStrip className="size-5 text-white" weight="fill" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">Rendering Video</h3>
                  <p className="text-[10px] text-muted-foreground">{projectName}</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="size-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Progress Section */}
            <div className="px-5 py-6 space-y-4">
              {/* Progress Ring */}
              <div className="flex flex-col items-center gap-3">
                <div className="relative size-20">
                  <svg className="size-20 -rotate-90" viewBox="0 0 80 80">
                    <circle
                      cx="40"
                      cy="40"
                      r="34"
                      fill="none"
                      stroke="oklch(0.2 0.01 265 / 0.5)"
                      strokeWidth="5"
                    />
                    <motion.circle
                      cx="40"
                      cy="40"
                      r="34"
                      fill="none"
                      stroke="url(#progressGradient)"
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 34}`}
                      initial={{ strokeDashoffset: 2 * Math.PI * 34 }}
                      animate={{
                        strokeDashoffset: 2 * Math.PI * 34 * (1 - Math.min(progress, 100) / 100),
                      }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    />
                    <defs>
                      <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="oklch(0.65 0.22 280)" />
                        <stop offset="100%" stopColor="oklch(0.7 0.18 200)" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    {phase === "complete" ? (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", damping: 15, stiffness: 200 }}
                      >
                        <div className="size-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
                          <Check className="size-5 text-emerald-400" weight="bold" />
                        </div>
                      </motion.div>
                    ) : (
                      <span className="text-lg font-mono font-bold">
                        {Math.round(Math.min(progress, 100))}%
                      </span>
                    )}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  {phase === "complete" ? "Render complete! Your video is ready." : "Please wait while we render your video..."}
                </p>
              </div>

              {/* Progress Bar */}
              <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500"
                  initial={{ width: "0%" }}
                  animate={{ width: `${Math.min(progress, 100)}%` }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                />
              </div>

              {/* Console Log */}
              <div className="rounded-xl bg-black/40 border border-border/50 p-3 h-40 overflow-y-auto font-mono text-[10px] leading-relaxed space-y-1">
                {LOG_LINES.slice(0, logIndex + 1).map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex items-start gap-2 ${
                      line.level === "success" ? "text-emerald-400" : "text-muted-foreground"
                    }`}
                  >
                    <span className="shrink-0 text-[9px] opacity-50">{line.time}</span>
                    <span>
                      {line.level === "success" ? "✓ " : "→ "}
                      {line.msg}
                    </span>
                  </motion.div>
                ))}
                {phase === "rendering" && (
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="text-muted-foreground"
                  >
                    _
                  </motion.span>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-2 px-5 py-3 border-t border-border/50 bg-background/30">
              {phase === "complete" ? (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={onClose}
                    className="border-border/50 text-xs"
                  >
                    Close
                  </Button>
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white border-0 text-xs"
                  >
                    <Play className="size-3.5" weight="fill" />
                    Preview
                  </Button>
                </>
              ) : (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  className="text-muted-foreground text-xs"
                >
                  Cancel
                </Button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}