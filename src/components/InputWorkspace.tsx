"use client";

import { useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDropzone } from "react-dropzone";
import {
  FileText,
  GitBranch,
  ImageIcon,
  Loader2,
  Sparkles,
  Link2,
  Upload,
  CheckCircle2,
} from "lucide-react";

type InputMode = "github" | "paste" | "file";

interface InputWorkspaceProps {
  onGenerate: (input: string) => Promise<void>;
  loading: boolean;
}

const SAMPLE = `# Repo2Pitch

Convert technical documentation into investor-ready PowerPoint decks.

## Stack
Next.js, Tailwind, Framer Motion, Algorand x402, pptxgenjs.

## Value
Free teaser slides. Full 15-slide deck + customizer unlocked via 1 ALGO.

## Problem
Technical founders struggle to translate their README into investor-speak.

## Solution
AI-powered transformation of raw docs into structured pitch narratives.
`;

const tabs: { id: InputMode; label: string; icon: typeof GitBranch; desc: string }[] = [
  { id: "github", label: "GitHub URL", icon: Link2, desc: "Paste a GitHub repo or README URL" },
  { id: "paste", label: "Text Paste", icon: FileText, desc: "Paste raw markdown or plain text" },
  { id: "file", label: "File Upload", icon: Upload, desc: "Upload .md, .txt, or .json" },
];

export function InputWorkspace({ onGenerate, loading }: InputWorkspaceProps) {
  const [mode, setMode] = useState<InputMode>("github");
  const [githubUrl, setGithubUrl] = useState("");
  const [text, setText] = useState(SAMPLE);
  const [fileName, setFileName] = useState<string | null>(null);
  const [uploadedText, setUploadedText] = useState("");

  const onDropDocs = useCallback((files: File[]) => {
    const file = files[0];
    if (!file) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result ?? "");
      setUploadedText(content || `# Uploaded: ${file.name}\n\nDocument ingested.`);
    };
    reader.readAsText(file);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: onDropDocs,
    multiple: false,
    accept: {
      "text/plain": [".txt", ".md"],
      "text/markdown": [".md", ".markdown"],
      "application/json": [".json"],
    },
  });

  const getActiveInput = () => {
    if (mode === "github") return githubUrl;
    if (mode === "paste") return text;
    return uploadedText;
  };

  const canGenerate = () => {
    if (mode === "github") return githubUrl.trim().length > 0;
    if (mode === "paste") return text.trim().length > 0;
    return uploadedText.trim().length > 0;
  };

  return (
    <div className="glass-panel rounded-2xl overflow-hidden">
      {/* Tab bar */}
      <div className="flex border-b border-[#1f2335] bg-[#0d0e17]/50">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = mode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id)}
              className={`relative flex flex-1 items-center justify-center gap-2 px-4 py-3.5 text-sm transition-all ${
                active
                  ? "text-[#7aa2f7]"
                  : "text-[#414868] hover:text-[#787c99]"
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline font-medium">{tab.label}</span>
              {active && (
                <motion.span
                  layoutId="tab-underline"
                  className="absolute inset-x-0 bottom-0 h-px bg-[#7aa2f7]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      <div className="p-5 sm:p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            {/* GitHub URL tab */}
            {mode === "github" && (
              <div className="space-y-3">
                <p className="text-xs text-[#414868]">
                  Enter a GitHub repository URL or raw README link.
                </p>
                <div className="flex items-center gap-2 rounded-xl border border-[#1f2335] bg-[#0d0e17]/60 px-4 py-3 transition focus-within:border-[#7aa2f7]/50">
                  <GitBranch className="h-4 w-4 shrink-0 text-[#414868]" />
                  <input
                    type="url"
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    placeholder="https://github.com/owner/repo or raw README URL"
                    className="flex-1 bg-transparent text-sm text-[#c0caf5] outline-none placeholder:text-[#414868]"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    "https://github.com/vercel/next.js",
                    "https://github.com/torvalds/linux",
                  ].map((ex) => (
                    <button
                      key={ex}
                      type="button"
                      onClick={() => setGithubUrl(ex)}
                      className="rounded-md border border-[#1f2335] px-2.5 py-1 text-xs text-[#414868] transition hover:border-[#414868] hover:text-[#787c99]"
                    >
                      {ex.replace("https://github.com/", "")}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Text paste tab */}
            {mode === "paste" && (
              <div className="space-y-2">
                <p className="text-xs text-[#414868]">
                  Paste a README, architecture notes, or raw project description.
                </p>
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  rows={12}
                  spellCheck={false}
                  placeholder="Paste your docs here…"
                  className="w-full resize-y rounded-xl border border-[#1f2335] bg-[#0d0e17]/60 p-4 font-mono text-sm leading-relaxed text-[#c0caf5] outline-none transition placeholder:text-[#414868] focus:border-[#7aa2f7]/50"
                />
                <p className="text-right text-xs text-[#414868]">
                  {text.length.toLocaleString()} chars
                </p>
              </div>
            )}

            {/* File upload tab */}
            {mode === "file" && (
              <div>
                <div
                  {...getRootProps()}
                  className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-14 transition-all ${
                    isDragActive
                      ? "border-[#7aa2f7] bg-[#7aa2f7]/5"
                      : fileName
                      ? "border-[#9ece6a]/50 bg-[#9ece6a]/5"
                      : "border-[#1f2335] bg-[#0d0e17]/40 hover:border-[#414868]"
                  }`}
                >
                  <input {...getInputProps()} />
                  {fileName ? (
                    <>
                      <CheckCircle2 className="mb-3 h-8 w-8 text-[#9ece6a]" />
                      <p className="text-sm font-medium text-[#9ece6a]">{fileName}</p>
                      <p className="mt-1 text-xs text-[#414868]">
                        {uploadedText.length.toLocaleString()} chars · Click to replace
                      </p>
                    </>
                  ) : isDragActive ? (
                    <>
                      <Upload className="mb-3 h-8 w-8 text-[#7aa2f7]" />
                      <p className="text-sm text-[#7aa2f7]">Drop it here…</p>
                    </>
                  ) : (
                    <>
                      <ImageIcon className="mb-3 h-8 w-8 text-[#414868]" />
                      <p className="text-sm text-[#787c99]">Drop .md / .txt / .json here</p>
                      <p className="mt-1 text-xs text-[#414868]">or click to browse</p>
                    </>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Generate button */}
        <motion.button
          type="button"
          disabled={loading || !canGenerate()}
          onClick={() => onGenerate(getActiveInput())}
          whileHover={{ scale: loading ? 1 : 1.01 }}
          whileTap={{ scale: loading ? 1 : 0.99 }}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#7aa2f7] px-5 py-2.5 text-sm font-semibold text-[#09090b] transition hover:bg-[#89b4fa] hover:shadow-[0_0_20px_rgba(122,162,247,0.3)] disabled:cursor-not-allowed disabled:opacity-40"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Generating outline…
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              Generate Deck Outline
            </>
          )}
        </motion.button>
      </div>
    </div>
  );
}
