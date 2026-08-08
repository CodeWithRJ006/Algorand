"use client";

import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { AuthModal } from "@/components/AuthModal";
import { CustomizerStudio } from "@/components/CustomizerStudio";
import { InputWorkspace } from "@/components/InputWorkspace";
import { Navbar } from "@/components/Navbar";
import { TeaserViewer } from "@/components/TeaserViewer";
import { X402PaymentModal } from "@/components/X402PaymentModal";
import type {
  DeckThemeId,
  FullDeckResponse,
  OutlineResponse,
  PaymentRequiredPayload,
  PitchSlide,
} from "@/lib/types";
import { AlertCircle } from "lucide-react";

export default function WorkspacePage() {
  const [authOpen, setAuthOpen] = useState(false);
  const [inputSnapshot, setInputSnapshot] = useState("");
  const [outlineLoading, setOutlineLoading] = useState(false);
  const [unlockLoading, setUnlockLoading] = useState(false);
  const [slides, setSlides] = useState<PitchSlide[] | null>(null);
  const [unlocked, setUnlocked] = useState(false);
  const [txId, setTxId] = useState<string | null>(null);
  const [themeId, setThemeId] = useState<DeckThemeId>("cyberpunk-obsidian");
  const [payment, setPayment] = useState<PaymentRequiredPayload | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateOutline = useCallback(async (input: string) => {
    setError(null);
    setUnlocked(false);
    setTxId(null);
    setSlides(null);
    setOutlineLoading(true);
    setInputSnapshot(input);

    try {
      const res = await fetch("/api/generate-outline", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error((data as { error?: string }).error ?? "Failed to generate outline");
      }
      const data = (await res.json()) as OutlineResponse;
      setSlides(data.slides);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setOutlineLoading(false);
    }
  }, []);

  const requestFullDeck = useCallback(
    async (bearerTx?: string) => {
      setError(null);
      setUnlockLoading(true);

      try {
        const headers: Record<string, string> = {
          "Content-Type": "application/json",
        };
        if (bearerTx) {
          headers.Authorization = `Bearer ${bearerTx}`;
        }

        const res = await fetch("/api/generate-full-deck", {
          method: "POST",
          headers,
          body: JSON.stringify({ input: inputSnapshot }),
        });

        if (res.status === 402) {
          window.dispatchEvent(new CustomEvent("jury-log", { detail: "POST /api/generate... -> 🔴 402 PAYMENT REQUIRED" }));
          const payload = (await res.json()) as PaymentRequiredPayload;
          setPayment(payload);
          setModalOpen(true);
          return;
        }

        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error((data as { error?: string }).error ?? "Failed to unlock deck");
        }

        window.dispatchEvent(new CustomEvent("jury-log", { detail: "POST /api/generate... (with Bearer) -> 🟢 200 OK" }));
        const data = (await res.json()) as FullDeckResponse;
        setSlides(data.slides);
        setThemeId(data.theme);
        setTxId(data.transactionId);
        setUnlocked(true);
        setModalOpen(false);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Something went wrong");
      } finally {
        setUnlockLoading(false);
      }
    },
    [inputSnapshot],
  );

  return (
    <div className="relative flex min-h-screen flex-col">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 top-48 h-72 w-72 rounded-full bg-[#7aa2f7] opacity-[0.03] blur-[100px]" />
      </div>

      <Navbar onSignIn={() => setAuthOpen(true)} onStart={() => setAuthOpen(true)} />

      <main className="relative z-10 mx-auto w-full max-w-5xl flex-1 px-5 py-12">
        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-widest text-[#414868]">
            Studio
          </p>
          <h1 className="text-3xl font-black tracking-tighter text-white sm:text-4xl">
            Workspace
          </h1>
          <p className="mt-2 text-sm text-[#414868]">
            Ingest docs via GitHub URL, text paste, or file upload — then generate your pitch deck.
          </p>
        </motion.div>

        {/* Input workspace with tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
        >
          <InputWorkspace onGenerate={generateOutline} loading={outlineLoading} />
        </motion.div>

        {/* Error state */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 flex items-start gap-3 rounded-xl border border-[#f7768e]/20 bg-[#f7768e]/10 px-4 py-3"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#f7768e]" />
            <p className="text-sm text-[#f7768e]">{error}</p>
          </motion.div>
        )}

        {/* Teaser viewer */}
        {slides && !unlocked && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-8"
          >
            <TeaserViewer
              slides={slides}
              themeId={themeId}
              unlocking={unlockLoading && !modalOpen}
              onUnlock={() => requestFullDeck()}
            />
          </motion.div>
        )}

        {/* Full customizer studio */}
        {slides && unlocked && txId && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-8"
          >
            <CustomizerStudio
              slides={slides}
              themeId={themeId}
              transactionId={txId}
              onSlidesChange={setSlides}
              onThemeChange={setThemeId}
            />
          </motion.div>
        )}
      </main>

      <footer className="border-t border-[#1f2335] py-8 text-center text-xs text-[#414868]">
        Repo2Pitch x402 · Built for Algorand hackathons
      </footer>

      <X402PaymentModal
        open={modalOpen}
        payment={payment}
        onClose={() => setModalOpen(false)}
        onAuthorized={(id) => {
          void requestFullDeck(id);
        }}
      />

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
}
