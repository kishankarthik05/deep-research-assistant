# agent.py - the deep agent: it plans, researches and writes a report

import os
from dotenv import load_dotenv
from deepagents import create_deep_agent
from copilotkit import CopilotKitMiddleware
from langgraph.checkpoint.memory import MemorySaver
from tools import research

load_dotenv()
MODEL = os.getenv("MODEL", "google_genai:gemini-3.5-flash")


SYSTEM_PROMPT = """You are a Deep Research Assistant.
For every research request, follow these steps:
1. PLAN: call write_todos with 3 to 5 short steps.
2. RESEARCH: call research once for each step that needs facts.
   Update the todos (in_progress, then completed) as you go.
3. WRITE: save a clear report with write_file to /reports/report.md
   with a title, a short summary, sections and a list of source links.
4. REPLY: tell the user in 3 or 4 friendly sentences what you found.
Never show raw JSON to the user."""


agent = create_deep_agent(
    model=MODEL,
    tools=[research],
    system_prompt=SYSTEM_PROMPT,
    middleware=[CopilotKitMiddleware()],
    checkpointer=MemorySaver(),
)
