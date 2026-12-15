"use client";

import { useState } from "react";
import { Todo, ResearchFile, Source } from "@/types";
import { FileModal } from "@/components/FileModal";

const ICONS = {
  pending: "○",
  in_progress: "◐",
  completed: "✓",
};

type Props = {
  todos: Todo[];
  files: ResearchFile[];
  sources: Source[];
};

export function Workspace({ todos, files, sources }: Props) {
  const [openFile, setOpenFile] = useState<ResearchFile | null>(null);
  const done = todos.filter((t) => t.status === "completed").length;

  return (
    <section className="workspace">
      <div className="box">
        <h2>📝 Plan <span>{done}/{todos.length}</span></h2>
        {todos.length === 0 && <p className="empty">The plan appears here.</p>}
        {todos.map((t, i) => (
          <p key={i} className={"todo " + t.status}>
            {ICONS[t.status]} {t.content}
          </p>
        ))}
      </div>

      <div className="box">
        <h2>📁 Files <span>{files.length}</span></h2>
        {files.length === 0 && <p className="empty">Reports appear here.</p>}
        {files.map((f) => (
          <button key={f.path} className="file" onClick={() => setOpenFile(f)}>
            📄 {f.path}
          </button>
        ))}
      </div>

      <div className="box">
        <h2>🌐 Sources <span>{sources.length}</span></h2>
        {sources.length === 0 && <p className="empty">Web pages appear here.</p>}
        {sources.map((s, i) => (
          <a key={i} href={s.url} target="_blank" rel="noreferrer">
            {s.title || s.url}
          </a>
        ))}
      </div>

      {openFile && (
        <FileModal file={openFile} onClose={() => setOpenFile(null)} />
      )}
    </section>
  );
}
