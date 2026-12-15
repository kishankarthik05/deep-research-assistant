# main.py - serves the agent to the web page using the AG-UI protocol

import uvicorn
from dotenv import load_dotenv
from fastapi import FastAPI
from ag_ui_langgraph import add_langgraph_fastapi_endpoint
from copilotkit import LangGraphAGUIAgent
from copilotkit.langgraph import copilotkit_customize_config

load_dotenv()
from agent import agent

app = FastAPI()

# Show only the main agent's own tool calls in the chat
config = copilotkit_customize_config(
    emit_tool_calls=["write_todos", "research", "write_file",
                     "read_file", "edit_file"])

config["recursion_limit"] = 100

add_langgraph_fastapi_endpoint(
    app=app,
    agent=LangGraphAGUIAgent(
        name="research_assistant",
        description="Plans, researches the web and writes reports",
        graph=agent,
        config=config,
    ),
    path="/",
)

@app.get("/health")
def health():
    return {"status": "ok"}


if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8123, reload=True)
