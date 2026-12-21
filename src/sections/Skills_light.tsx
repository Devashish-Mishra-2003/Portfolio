import { useTypewriter } from "../hooks/useTypewriter";
import SkillChipLight from "../components/SkillChip_light";

export default function SkillsLight() {
  const { displayed } = useTypewriter(
    "A comprehensive breakdown of my technical arsenal. I'm constantly iterating on this stack to stay at the forefront of AI and Cloud engineering."
  );

  const skillGroups = [
    { title: "Languages", bg: "bg-[#FF9B9B]", skills: ["C++", "Python", "JavaScript", "TypeScript", "SQL"] },
    { title: "Frameworks & Graphics", bg: "bg-[#B095FF]", skills: ["React", "Three.js", "FastAPI", "TensorFlow", "PyTorch", "SFML", "Tailwind CSS"] },
    { title: "AI & Computer Vision", bg: "bg-[#6EC1DF]", skills: ["Computer Vision", "OpenCV", "MediaPipe", "CNNs", "XGBoost", "NLP", "Agentic RAG"] },
    { title: "Cloud & DevOps", bg: "bg-[#FFC65C]", skills: ["AWS EC2", "AWS S3", "Cron", "Nginx", "Linux"] },
    { title: "Databases", bg: "bg-[#71E0B3]", skills: ["PostgreSQL", "Supabase", "MongoDB", "MySQL", "SQLite", "Atlas"] },
    { title: "Core CS", bg: "bg-[#F7CB45]", skills: ["DSA", "OOP", "System Design", "DBMS", "Networking"] },
    { title: "Tools", bg: "bg-[#FFAE73]", skills: ["Git", "GitHub", "Blender", "VS Code", "Jupyter", "Figma"] }
  ];

  return (
    <section id="skills" className="bg-[#F9F5F2] py-24 font-sans border-b-4 border-[#282825] overflow-hidden relative">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 relative z-10">

        <div className="inline-block bg-[#282825] px-6 py-2 border-4 border-[#282825] mb-8 shadow-[6px_6px_0px_0px_#F7CB45] rotate-1">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white">
              Tech Stack
            </h2>
        </div>

        <p className="text-xl md:text-2xl font-bold text-[#282825]/80 max-w-3xl min-h-[5rem] leading-relaxed mb-20">
          {displayed}
          <span className="animate-pulse ml-2 text-[#F7CB45] bg-[#282825] px-1 font-black inline-block">_</span>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {skillGroups.map((group, idx) => (
            <div key={idx} className="relative group">
              {/* Box container for the category */}
              <div className={`absolute inset-0 ${group.bg} border-4 border-[#282825] translate-x-3 translate-y-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`} />
              
              <div className="relative z-10 bg-white border-4 border-[#282825] p-6 h-full transition-transform group-hover:-translate-x-1 group-hover:-translate-y-1">
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-8 h-8 border-4 border-[#282825] ${group.bg} flex-shrink-0`} />
                  <h3 className="text-2xl font-black uppercase tracking-tighter text-[#282825] leading-none">
                    {group.title}
                  </h3>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  {group.skills.map((skill) => (
                    <SkillChipLight key={skill} label={skill} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}