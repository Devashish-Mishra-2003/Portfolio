import ProjectCardLight from "../components/ProjectCard_light";
import { useTypewriter } from "../hooks/useTypewriter";

export default function ProjectsLight() {
  const { displayed } = useTypewriter(
    "Showcasing high-impact systems built with precision. These projects represent my journey through AI, Cloud, and Engineering."
  );

  const projectData = [
    {
      title: "StoriesGPT-50M",
      description: "Designed and trained a 50M parameter GPT-style LLM from scratch on the TinyStories dataset. Engineered custom transformer blocks and optimized training pipeline.",
      tech: "Python · PyTorch · Transformers · LLM",
      github: "https://github.com/Devashish-Mishra-2003/StoriesGPT_50M"
    },
    {
      title: "NovusAI",
      description: "Agentic RAG platform for biomedical research, orchestrating multiple autonomous agents for parallel retrieval and synthesis. Built async pipelines to reduce response latency.",
      tech: "FastAPI · React · Groq API · Supabase · Agentic RAG",
      github: "https://github.com/Devashish-Mishra-2003/NovusAI",
      live: "https://novusai.netlify.app/"
    },
    {
      title: "Pawdentify",
      description: "End-to-end dog breed classification system using EfficientNet with real-time inference. Deployed FastAPI backend on AWS EC2, integrated S3 for model storage.",
      tech: "TensorFlow · FastAPI · React · AWS EC2 · S3 · Nginx",
      github: "https://github.com/Devashish-Mishra-2003/Pawdentify",
      live: "https://pawdentify-frontend.vercel.app/"
    },
    {
      title: "JobSync",
      description: "Resume–JD matching platform with structured scoring and actionable feedback. Optimized NLP pipelines to reduce evaluation time from minutes to seconds.",
      tech: "Python · NLP · FastAPI · Streamlit",
      github: "https://github.com/Devashish-Mishra-2003/JobSync",
      live: "https://jobsync-horizon.streamlit.app/"
    },
    {
      title: "10 Seconds Ahead",
      description: "A strategy-based game engine built with a custom real-time render loop, 2D coordinate matrices, and deterministic state updates. Engineered for low-latency, frame-safe simulation.",
      tech: "C++ · SFML · Real-Time Rendering · Coordinate Math · Simulation",
      github: "https://github.com/Devashish-Mishra-2003/10_Seconds_Ahead"
    }
  ];

  return (
    <section id="projects" className="bg-[#F9F5F2] font-sans border-b-4 border-[#282825] relative overflow-hidden">
      {/* Background Decorative Pattern */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#F7CB45] border-l-4 border-b-4 border-[#282825] translate-x-32 -translate-y-32 rotate-12 opacity-50 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-24 relative z-10">
        <div className="inline-block bg-[#B095FF] px-6 py-2 border-4 border-[#282825] mb-8 shadow-[6px_6px_0px_0px_#282825] -rotate-1">
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-[#282825]">
            Works
          </h2>
        </div>

        <p className="text-xl md:text-2xl font-bold text-[#282825]/80 max-w-3xl min-h-[5rem] leading-relaxed">
          {displayed}
          <span className="animate-pulse ml-2 text-[#F7CB45] bg-[#282825] px-1 font-black inline-block">_</span>
        </p>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
          {projectData.map((project, idx) => (
            <ProjectCardLight key={idx} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}