# test_research.py - try the researcher on its own, in the terminal

from tools import run_researcher

answer = run_researcher(input("Research question: "))

print("\nSUMMARY:\n" + answer["summary"])

print("\nSOURCES:")
for source in answer["sources"]:
    print("-", source["title"], "->", source["url"])
