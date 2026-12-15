"use client";

import { useRef, useState } from "react";
import { CopilotChat } from "@copilotkit/react-ui";
import { useDefaultTool } from "@copilotkit/react-core";
import { ToolCard } from "@/components/ToolCard";
import { Workspace } from "@/components/Workspace";
import { Todo, ResearchFile, Source } from "@/types";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [files, setFiles] = useState<ResearchFile[]>([]);
  const [sources, setSources] = useState<Source[]>([]);
  const seen = useRef(new Set<string>());

  function handleTool(name: string, args: any, result: any) {
    const key = name + JSON.stringify(args);
    if (seen.current.has(key)) return;
    seen.current.add(key);

    if (name === "write_todos") setTodos(args.todos || []);

    if (name === "write_file") {
      setFiles((old) => [
        ...old.filter((f) => f.path !== args.file_path),
        { path: args.file_path, content: args.content },
      ]);
    }

    if (name === "edit_file") {
      setFiles((old) =>
        old.map((f) =>
          f.path === args.file_path
            ? {
                ...f,
                content: f.content.replace(args.old_string, args.new_string),
              }
            : f
        )
      );
    }

    if (name === "research") {
      const data = typeof result === "string" ? safeParse(result) : result;
      setSources((old) => [...old, ...(data?.sources || [])]);
    }
  }

  useDefaultTool({
    render: (props: any) => (
      <ToolCard {...props} onDone={handleTool} />
    ),
  });

  return (
    <main className="layout">
      <section className="chat-panel">
        <h1>🔎 Deep Research Assistant</h1>

        <CopilotChat
          className="chat"
          labels={{
            initial: "Hi! What should I research for you?",
            placeholder: "Ask me to research any topic…",
          }}
        />
      </section>

      <Workspace todos={todos} files={files} sources={sources} />
    </main>
  );
}

function safeParse(text: string) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
