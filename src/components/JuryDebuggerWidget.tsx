"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, ChevronDown, Activity } from "lucide-react";

interface LogEntry {
  id: string;
  timestamp: Date;
  message: string;
}

export function JuryDebuggerWidget() {
  const [open, setOpen] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleJuryLog = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      setLogs((prev) => [
        ...prev,
        {
          id: Math.random().toString(36).slice(2, 9),
          timestamp: new Date(),
          message: customEvent.detail,
        },
      ]);
    };

    window.addEventListener("jury-log", handleJuryLog);
    return () => window.removeEventListener("jury-log", handleJuryLog);
  }, []);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs, open]);

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            type="button"
            onClick={() => setOpen(true)}
            className="group flex items-center justify-center rounded-full bg-[#1a1b26] p-3 shadow-xl shadow-[#7aa2f7]/10 transition hover:bg-[#1f2335] neon-border"
            title="Open Jury Debugger"
          >
            <div className="relative">
              <Terminal className="h-6 w-6 text-[#7aa2f7]" />
              {logs.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-3 w-3 items-center justify-center rounded-full bg-[#f7768e] text-[8px] font-bold text-white">
                  {logs.length}
                </span>
              )}
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", bounce: 0.15 }}
            className="flex h-[320px] w-[400px] max-w-[calc(100vw-32px)] flex-col overflow-hidden rounded-xl border border-[#1f2335] bg-[#09090b]/95 shadow-2xl backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#1f2335] bg-[#1a1b26]/50 px-4 py-2.5">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-[#7aa2f7]" />
                <span className="text-xs font-bold uppercase tracking-widest text-[#787c99]">
                  Jury Debugger
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setLogs([])}
                  className="rounded-md px-2 py-1 text-xs font-semibold text-[#414868] transition hover:bg-[#1f2335] hover:text-[#c0caf5]"
                >
                  CLEAR
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-md p-1.5 text-[#414868] transition hover:bg-[#1f2335] hover:text-[#c0caf5]"
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Logs area */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 font-mono text-[11px] leading-relaxed"
            >
              {logs.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-[#414868]">
                  <Terminal className="mb-2 h-6 w-6 opacity-20" />
                  <p>Waiting for network events...</p>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  {logs.map((log) => (
                    <div
                      key={log.id}
                      className="border-l-2 pl-2"
                      style={{
                        borderColor: log.message.includes("🔴")
                          ? "#f7768e"
                          : log.message.includes("🟢")
                          ? "#9ece6a"
                          : "#7aa2f7",
                      }}
                    >
                      <span className="mr-2 text-[#414868]">
                        [{log.timestamp.toLocaleTimeString()}]
                      </span>
                      <span
                        className={
                          log.message.includes("🔴")
                            ? "text-[#f7768e]"
                            : log.message.includes("🟢")
                            ? "text-[#9ece6a]"
                            : "text-[#c0caf5]"
                        }
                      >
                        {log.message}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
