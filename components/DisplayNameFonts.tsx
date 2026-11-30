"use client";

import { useId, useState } from "react";
import { convert, DISCORD_NAME_LIMIT as NAME_LIMIT, visibleLength } from "@/lib/fonts";
import { useCopy } from "./ToastProvider";

const styles = [
  { id: "bold-serif", name: "Bold" },
  { id: "bold-script", name: "Cursive" },
  { id: "bold-fraktur", name: "Gothic" },
  { id: "double-struck", name: "Outline" },
  { id: "small-caps", name: "Small caps" },
  { id: "monospace", name: "Typewriter" },
  { id: "bold-sans", name: "Bold sans" },
  { id: "bubble", name: "Bubble" },
] as const;

/** Free alternative to Nitro name styles: Unicode fonts for a display name, with the 32-character check. */
export function DisplayNameFonts() {
  const id = useId();
  const copy = useCopy();
  const [name, setName] = useState("");
  const source = name.trim() || "Moonlight";

  return (
    <div className="my-6 rounded-2xl border border-border bg-surface p-4 sm:p-5">
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-text">
        Your display name
      </label>
      <input
        id={id}
        value={name}
        maxLength={NAME_LIMIT}
        placeholder="Type your name"
        onChange={(e) => setName(e.target.value)}
        className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-[15px] text-text outline-none focus:border-accent focus:ring-4 focus:ring-accent/15"
      />
      <div role="list" className="mt-3 grid gap-2 sm:grid-cols-2">
        {styles.map((style) => {
          const out = convert(style.id, source);
          const length = visibleLength(out);
          const tooLong = length > NAME_LIMIT;
          return (
            <div role="listitem" key={style.id} className="flex">
              <button
                type="button"
                onClick={() => copy(out, `${style.name} name`)}
                className="flex w-full items-center justify-between gap-3 rounded-lg border border-border bg-surface px-3 py-2.5 text-left transition-colors hover:border-accent hover:bg-accent-soft"
              >
                <span className="min-w-0">
                  <span className="block text-xs text-muted">{style.name}</span>
                  <span className="block truncate text-lg text-text">{out}</span>
                </span>
                <span className="flex shrink-0 flex-col items-end gap-0.5">
                  <span className="text-xs font-semibold text-accent">Copy</span>
                  <span className={`text-[11px] tabular-nums ${tooLong ? "text-red-600" : "text-muted"}`}>
                    {length}/{NAME_LIMIT}
                  </span>
                </span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
