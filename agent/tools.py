# tools.py - the research tools: a web search and a "researcher" helper

import os
from concurrent.futures import ThreadPoolExecutor
from dotenv import load_dotenv
from langchain.agents import create_agent
from langchain_core.tools import tool
from tavily import TavilyClient

load_dotenv()

MODEL = os.getenv("MODEL", "google_genai:gemini-3.5-flash")
tavily = TavilyClient(api_key=os.getenv("TAVILY_API_KEY"))


def tavily_search(query):
    # Ask Tavily for the top 5 web pages about the query
    results = tavily.search(query=query, max_results=5)
    return [
        {
            "title": r["title"],
            "url": r["url"],
            "content": r["content"][:2000]
        }
        for r in results["results"]
    ]


RESEARCHER_PROMPT = """You are a careful web researcher.
Call web_search one or two times with short, focused queries.
Then write a summary of 4 to 6 sentences with the key facts
and numbers you found. Write plain sentences, not JSON."""


def run_researcher(question):
    sources = []  # every page the helper reads

    @tool
    def web_search(query: str) -> list[dict]:
        """Search the web. Returns pages with a title, url and text."""
        pages = tavily_search(query)
        sources.extend(pages)
        return pages

    helper = create_agent(
        model=MODEL,
        tools=[web_search],
        system_prompt=RESEARCHER_PROMPT
    )

    result = helper.invoke({
        "messages": [
            {"role": "user", "content": question}
        ]
    })

    return {
        "summary": result["messages"][-1].text,
        "sources": [
            {"title": s["title"], "url": s["url"]}
            for s in sources
        ]
    }


@tool
def research(question: str) -> dict:
    """Research ONE question on the web using a helper agent.
    Returns a short summary and the list of web sources it used."""

    # Run the helper in its own thread, so its private steps
    # don't stream into the chat window
    with ThreadPoolExecutor(max_workers=1) as pool:
        return pool.submit(run_researcher, question).result()
