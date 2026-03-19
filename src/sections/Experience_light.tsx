import { useTypewriter } from "../hooks/useTypewriter";

export default function ExperienceLight() {
  const { displayed } = useTypewriter(
    "A timeline of my professional growth. I've focused on delivering measurable impact through AI and Cloud infrastructure."
  );

  const experiences = [
    {
      company: "IBM SkillsBuild",
      role: "AI & Cloud Intern",
      period: "Jul 2025 – Aug 2025",
      points: [
        "Built production-grade data pipelines and REST APIs for model training and inference.",
        "Deployed cloud services using IBM Watson APIs for real-time system integration.",
        "Developed an XGBoost classifier achieving a 0.94 F1-score with balanced performance.",
        "Improved reliability through structured logging and performance tuning."
      ]
    },
    {
      company: "Infosys Springboard",
      role: "AI / ML Intern",
      period: "Aug 2025 – Oct 2025",
      points: [
        "Built end-to-end pipelines for data preprocessing and model training.",
        "Reduced experimentation iteration time by approximately 30%.",
        "Trained CNN models achieving ~89% validation accuracy.",
        "Delivered a production-ready system selected as the official cohort submission."
      ]
    }
  ];

  return (
    <section id="experience" className="bg-white py-24 font-sans border-b-4 border-[#282825]">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        
        <div className="inline-block bg-[#F7CB45] px-6 py-2 border-4 border-[#282825] mb-8 shadow-[6px_6px_0px_0px_#282825] rotate-1">
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-[#282825]">
            Experience
          </h2>
        </div>

        <p className="text-xl md:text-2xl font-bold text-[#282825]/80 max-w-3xl min-h-[5rem] leading-relaxed mb-24">
          {displayed}
          <span className="animate-pulse ml-2 text-[#282825] bg-[#F7CB45] px-1 font-black inline-block">_</span>
        </p>

        <div className="relative border-l-8 border-[#282825] ml-4 md:ml-12 space-y-20 pb-10">
          {experiences.map((exp, index) => (
            <div key={index} className="relative pl-8 md:pl-16">
              
              {/* Timeline Node */}
              <div className="absolute -left-[20px] top-6 w-8 h-8 bg-white border-4 border-[#282825] rounded-none z-20 shadow-[4px_4px_0px_0px_#282825]" />

              <div className="relative group max-w-4xl">
                {/* Shadow */}
                <div className="absolute inset-0 bg-[#282825] translate-x-[8px] translate-y-[8px] group-hover:translate-x-[12px] group-hover:translate-y-[12px] transition-all" />
                
                {/* Card */}
                <div className="relative z-10 bg-[#F9F5F2] border-4 border-[#282825] p-8 md:p-12 transition-transform group-hover:-translate-x-1 group-hover:-translate-y-1">
                  
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
                    <div>
                      <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tighter text-[#282825]">
                        {exp.company}
                      </h3>
                      <p className="text-xl font-black text-white bg-[#282825] px-3 py-1 uppercase tracking-wider mt-3 inline-block border-2 border-[#282825]">
                        {exp.role}
                      </p>
                    </div>
                    <div className="bg-white text-[#282825] border-2 border-[#282825] px-4 py-2 text-sm font-black uppercase tracking-widest self-start md:-rotate-2 shadow-[2px_2px_0px_0px_#282825]">
                      {exp.period}
                    </div>
                  </div>

                  <ul className="mt-8 space-y-5">
                    {exp.points.map((point, i) => (
                      <li key={i} className="flex gap-4 items-start text-[#282825]/90 font-medium text-lg">
                        <span className="text-[#F7CB45] font-black text-2xl leading-none mt-1" style={{ WebkitTextStroke: '1px #282825' }}>*</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}