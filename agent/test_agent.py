# test_agent.py - run the whole deep agent in the terminal (no web page)

import os
from agent import agent

question = input("What should I research? ")
chat = {"configurable": {"thread_id": "test-1"}, "recursion_limit": 100}
result = agent.invoke(
    {"messages": [{"role": "user", "content": question}]},
    chat
)

print("\nPLAN:")
for todo in result.get("todos", []):
    print(f" [{todo['status']}] {todo['content']}")


# The agent's files live in its memory. Save them to real files too.
os.makedirs("output", exist_ok=True)
for path, data in result.get("files", {}).items():
    name = os.path.join("output", os.path.basename(path))
    with open(name, "w", encoding="utf-8") as f:
        f.write("\n".join(data["content"]))
    print("Saved:", name)

print("\nANSWER:\n" + result["messages"][-1].text)
