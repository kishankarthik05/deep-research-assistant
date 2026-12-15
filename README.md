# 🔎 Deep Research Assistant

An AI-powered research assistant that autonomously plans research tasks, searches the web, gathers information, and generates structured research reports.

Built using **Deep Agents, Tavily, FastAPI, Next.js, and CopilotKit**.

## ✨ Features

- **AI-powered research:** Research topics using an AI agent.
- **Automatic planning:** Breaks research requests into smaller tasks.
- **Web search:** Retrieves relevant information using Tavily.
- **Live progress tracking:** Displays research tasks and their completion status.
- **Source collection:** Collects links to relevant research sources.
- **Report generation:** Creates structured Markdown research reports.
- **Report viewer:** View and download generated reports.
- **Interactive interface:** Chat with the research assistant through a web interface.

## 🏗️ Architecture

```text
Deep Research Assistant
│
├── agent/
│   ├── .env
│   ├── requirements.txt
│   ├── tools.py
│   ├── agent.py
│   ├── main.py
│   ├── test_agent.py
│   └── test_research.py
│
└── frontend/
    ├── src/
    │   ├── app/
    │   │   ├── api/copilotkit/
    │   │   ├── globals.css
    │   │   ├── layout.tsx
    │   │   └── page.tsx
    │   ├── components/
    │   └── types.ts
    ├── package.json
    └── ...
```

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Python | Backend development |
| Deep Agents | Autonomous research agent |
| LangGraph | Agent orchestration |
| Gemini | Language model |
| Tavily | Web search |
| FastAPI | Backend API |
| Next.js | Frontend framework |
| React | User interface |
| TypeScript | Frontend development |
| CopilotKit | AI chat integration |
| React Markdown | Research report rendering |

## ⚙️ Prerequisites

Make sure you have installed:

- Python 3.12
- Node.js 20 or later
- npm
- Git
- Tavily API key
- Google Gemini API key

## 🚀 Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/kishankarthik05/deep-research-assistant.git
cd deep-research-assistant
```

### 2. Configure the backend

Navigate to the agent directory:

```bash
cd agent
```

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 3. Configure environment variables

Create a `.env` file inside the `agent` directory.

Add the following configuration:

```env
MODEL=google_genai:gemini-3.5-flash
GOOGLE_API_KEY=your_google_gemini_api_key
TAVILY_API_KEY=your_tavily_api_key
```

Replace the placeholder values with your own API keys.

**Important:** Never upload your `.env` file or expose your API keys publicly.

### 4. Start the backend

From the `agent` directory, run:

```bash
python main.py
```

The backend will run at:

```text
http://localhost:8123
```

Health check:

```text
http://localhost:8123/health
```

### 5. Configure the frontend

Open a second terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file inside `frontend` containing:

```env
AGENT_URL=http://localhost:8123
```

### 6. Start the frontend

Run:

```bash
npm run dev
```

Open the application:

```text
http://localhost:3000
```

## 💡 How It Works

1. The user submits a research topic through the chat interface.
2. The AI agent creates a research plan.
3. The agent performs web searches using Tavily.
4. Research progress and task status are displayed in the frontend.
5. The agent compiles its findings into a Markdown report.
6. The generated report can be viewed and downloaded.

## 🔑 API Services

- **Google AI Studio:** https://aistudio.google.com/
- **Tavily:** https://tavily.com/

Both services require their own API keys.

## 🔮 Future Improvements

- Support for multiple AI model providers.
- PDF report export.
- Research history and saved reports.
- Improved source verification and citations.
- Advanced research customization.
- User authentication and persistent storage.

## 👨‍💻 Author

**Kishan Karthik**

GitHub: [@kishankarthik05](https://github.com/kishankarthik05)

## 📄 License

No license has been added yet. All rights are reserved unless a license is subsequently added to this repository.
