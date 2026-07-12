// Add a new project by appending an object here — the grid renders itself from this list.
// status: "live" | "in-progress" | "archived"
const PROJECTS = [
  {
    name: "Arlo Chat",
    status: "live",
    description:
      "A full-stack real-time chat app with JWT-secured (cookie-based, refresh-token rotation) authentication. " +
      "Built with SignalR for one-to-one and group messaging, live presence tracking, and a friend-request system, " +
      "plus a background service that emails inactive users.",
    tags: ["Angular", "ASP.NET Core", "SignalR", "PostgreSQL", "EF Core", "JWT Auth"],
    repoUrl: "https://github.com/pavankr401/Arlo-Chat",
    liveUrl: "https://arlo-chat-k60i.onrender.com"
  },
  {
    name: "AI Quiz Validator",
    status: "in-progress",
    description:
      "Real-time multiplayer quiz platform (React, FastAPI, Socket.IO) that auto-generates open-ended questions " +
      "from an admin-uploaded document. Participants answer live under a timer while a LangGraph agentic pipeline " +
      "retrieves context via RAG, grades answers against a rubric with self-checking revisions, then ranks the winner.",
    tags: ["React", "FastAPI", "Socket.IO", "LangGraph", "RAG"],
    repoUrl: "https://github.com/pavankr401/AI-Quiz-Validator",
    liveUrl: null
  }
];
