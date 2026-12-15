"use client";

import { useEffect } from "react";

// How each of the agent's tools is shown in the chat
const LABELS: Record<string, string> = {
  write_todos: "📝 Updating the research plan",
  research: "🔍 Researching",
  write_file: "💾 Writing a file",
  edit_file: "✏ Editing a file",
  read_file: "📖 Reading a file",
};

type Props = {
  name: string;
  status: string;
  args: Record<string, any>;
  result: any;
  onDone: (name: string, args: Record<string, any>, result: any) => void;
};

export function ToolCard({ name, status, args, result, onDone }: Props) {
  const done = status === "complete";

  // When the tool has finished, tell the page so it can update the workspace
  useEffect(() => {
    if (done) onDone(name, args, result);
  }, [done]); // eslint-disable-line react-hooks/exhaustive-deps

  const detail = args.question || args.file_path || "";

  return (
    <div className={done ? "tool-card done" : "tool-card"}>
      <span>{LABELS[name] || "🛠 " + name}</span>
      {detail && <small>{String(detail).slice(0, 60)}</small>}
      <b>{done ? "✓" : "…"}</b>
    </div>
  );
}
