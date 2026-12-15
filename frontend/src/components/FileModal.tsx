"use client";

import ReactMarkdown from "react-markdown";
import { ResearchFile } from "@/types";

type Props = {
  file: ResearchFile;
  onClose: () => void;
};

export function FileModal({ file, onClose }: Props) {
  // Save the report as a .md file on your computer
  function download() {
    const blob = new Blob([file.content], { type: "text/markdown" });
    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = file.path.split("/").pop() || "report.md";
    link.click();
  }

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-top">
          <b>{file.path}</b>
          <button onClick={download}>⬇ Download</button>
          <button onClick={onClose}>✕</button>
        </div>
        <div className="markdown">
          <ReactMarkdown>{file.content}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
