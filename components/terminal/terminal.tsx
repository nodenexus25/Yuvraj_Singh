"use client";

import { motion } from "motion/react";
import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { CopyButton } from "@/components/ui/copy-button";
import { respond, whoami, type Line } from "@/lib/terminal";
import type { Content } from "@/lib/schemas";

type Entry = { id: number; input?: string; lines: Line[] };

function OutputLine({ line }: { line: Line }) {
  const linkProps = line.href?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
  const value = line.href ? (
    <a href={line.href} className="link break-words" {...linkProps}>
      {line.text}
    </a>
  ) : (
    <span className="break-words">{line.text}</span>
  );
  if (line.kind === "key") {
    return (
      <div className="grid grid-cols-[minmax(5.5rem,auto)_1fr] gap-x-3">
        <span className="text-accent">{line.label}:</span>
        {value}
      </div>
    );
  }
  const tone = line.kind === "muted" ? "text-muted" : line.kind === "error" ? "text-accent" : "text-text";
  return <div className={tone}>{value}</div>;
}

export function Terminal({ content }: { content: Content }) {
  const [entries, setEntries] = useState<Entry[]>(() => [{ id: 0, input: "whoami", lines: whoami(content) }]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState<number | null>(null);
  const nextId = useRef(1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries]);

  function run(raw: string) {
    const input = raw.trim();
    if (!input) return;
    setHistory((h) => (h[h.length - 1] === input ? h : [...h, input].slice(-50)));
    setCursor(null);
    const reply = respond(input, content);
    if (reply.clear) {
      setEntries([]);
      return;
    }
    setEntries((prev) => [...prev, { id: nextId.current++, input, lines: reply.lines }].slice(-30));
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    run(value);
    setValue("");
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowUp" && history.length > 0) {
      e.preventDefault();
      const next = cursor === null ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(next);
      setValue(history[next]);
    } else if (e.key === "ArrowDown" && cursor !== null) {
      e.preventDefault();
      const next = cursor + 1;
      if (next >= history.length) {
        setCursor(null);
        setValue("");
      } else {
        setCursor(next);
        setValue(history[next]);
      }
    }
  }

  return (
    <section aria-label="Interactive terminal" className="card overflow-hidden font-mono text-[13px] leading-relaxed">
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-1.5">
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-accent/70" />
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
          </span>
          <span className="text-muted">yuvraj@portfolio: ~</span>
        </div>
        <CopyButton value={content.site.email} label="Copy email address" />
      </div>

      <div
        ref={scrollRef}
        role="log"
        aria-live="polite"
        aria-relevant="additions"
        className="max-h-[22rem] min-h-[14rem] overflow-y-auto px-4 py-3"
        onClick={() => inputRef.current?.focus()}
      >
        {entries.map((entry) => (
          <motion.div
            key={entry.id}
            className="mb-3"
            initial={entry.id === 0 ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
          >
            {entry.input !== undefined && (
              <div>
                <span className="text-accent" aria-hidden="true">
                  ${" "}
                </span>
                <span className="text-text">{entry.input}</span>
              </div>
            )}
            <div className="mt-1 grid gap-0.5">
              {entry.lines.map((line, i) => (
                <OutputLine key={i} line={line} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-border px-4">
        <label htmlFor={inputId} className="text-accent">
          <span aria-hidden="true">$</span>
          <span className="sr-only">Ask a question or type a command</span>
        </label>
        <input
          ref={inputRef}
          id={inputId}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          maxLength={200}
          placeholder="ask me something, or type help"
          className="min-h-11 w-full bg-transparent text-text placeholder:text-muted/80 focus:outline-none"
        />
      </form>

      <div className="flex flex-wrap gap-2 border-t border-border px-4 py-3" aria-label="Suggested questions">
        {content.site.terminal.suggestions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => run(s)}
            className="min-h-11 rounded-md border border-border px-3 text-[12px] text-muted transition-colors hover:border-accent hover:text-accent"
          >
            {s}
          </button>
        ))}
      </div>
    </section>
  );
}
