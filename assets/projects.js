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
    name: "Live Customer Support Co-pilot",
    status: "in-progress",
    description:
      "Real-time RAG-powered support co-pilot built on a .NET microservices backend with Angular and SignalR " +
      "for live agent-facing updates, plus a FastAPI service running a LangGraph agentic pipeline that retrieves " +
      "relevant knowledge-base context and suggests live reply drafts to support agents as conversations happen.",
    tags: [".NET", "Microservices", "Angular", "SignalR", "FastAPI", "LangGraph", "RAG"],
    repoUrl: null,
    liveUrl: null
  }
];
