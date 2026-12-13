import Card from "../component/Card";

const projects = [
  {
    title: "testcontainers-java — MongoDBContainer fix",
    description:
      "Fixed a race condition in the wait strategy for MongoDBContainer when init scripts are used, using a log-message-based wait strategy plus a regression test.",
    tags: ["Java", "Open Source", "Testcontainers"],
    link: "https://github.com/testcontainers/testcontainers-java/pull/11965",
  },
  {
  title: "AI Interview Assistant",
  description: "An AI-powered tool to practice interviews with personalized feedback.",
  tags: ["Python", "Gemini API"],
  link: "https://github.com/devsuyash-Hq/Ai-interview-assistant",
},
{
  title: "InterviewRAG",
  description: "A Retrieval-Augmented Generation (RAG) application that retrieves relevant information from documents and provides context-aware AI answers.",
  tags: ["Python", "RAG", "Vector Database", "LLM"],
  link: "https://github.com/devsuyash-Hq/interviewrag",
},
{
  title: "MCP Server - Descope",
  description: "An MCP server that connects AI assistants with external tools and services through the Model Context Protocol.",
  tags: ["Python", "MCP", "Descope", "AI"],
  link: "https://github.com/devsuyash-Hq/mcp-server-descope",
},
{
  title: "RAG Application",
  description: "A document-based question-answering application that uses embeddings and semantic search to retrieve relevant information.",
  tags: ["Python", "RAG", "Ollama", "Embeddings"],
  link: "https://github.com/devsuyash-Hq/RAGv",
},
{
  title: "Student Management System",
  description: "A Java-based application for managing student records and performing student-related operations.",
  tags: ["Java", "Spring Boot", "MySQL"],
  link: "https://github.com/devsuyash-Hq/Student-Management-System",
},
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-3xl font-bold">Projects</h1>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <Card
              key={project.title}
              title={project.title}
              description={project.description}
              tags={project.tags}
              link={project.link}
            />
          ))}
        </div>
      </div>
    </main>
  );
}