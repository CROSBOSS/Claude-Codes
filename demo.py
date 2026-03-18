"""
Demo – Multi-Agent Web Dev System
Runs the three agents on a concrete example task.
"""
import os
from agents import build_app, save_results

# Make sure ANTHROPIC_API_KEY is set in your environment
if not os.environ.get("ANTHROPIC_API_KEY"):
    raise EnvironmentError(
        "ANTHROPIC_API_KEY environment variable is not set.\n"
        "Export it before running: export ANTHROPIC_API_KEY=your-key"
    )

DEMO_TASK = (
    "Build a modern To-Do List web application with the following features:\n"
    "- User registration and login (JWT auth)\n"
    "- CRUD operations for tasks (title, description, due date, priority, status)\n"
    "- Filter tasks by status (pending / in-progress / done) and priority\n"
    "- Responsive UI with dark/light mode toggle\n"
    "- Real-time updates via WebSocket when a task changes\n"
    "Tech stack: React + TypeScript (frontend), FastAPI + SQLite (backend)"
)

if __name__ == "__main__":
    results = build_app(DEMO_TASK, stream=True)
    save_results(results, "demo_output.json")
    print("\nAll agent outputs have been saved to demo_output.json")
