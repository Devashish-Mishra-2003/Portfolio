import { useTypewriter } from "../hooks/useTypewriter";

export default function EducationLight() {
  const { displayed } = useTypewriter(
    "A summary of my academic background and key milestones. Built on a foundation of continuous learning and leadership."
  );

  return (
    <section id="education" className="bg-[#B095FF] py-24 font-sans border-b-4 border-[#282825]">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        
        <div className="inline-block bg-white px-6 py-2 border-4 border-[#282825] mb-8 shadow-[6px_6px_0px_0px_#282825] -rotate-1">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-[#282825]">
              Academic
            </h2>
        </div>

        <p className="text-xl md:text-2xl font-bold text-[#282825] max-w-3xl min-h-[5rem] leading-relaxed mb-20 bg-white/50 p-4 border-2 border-[#282825] backdrop-blur-sm">
          {displayed}
          <span className="animate-pulse ml-2 text-white bg-[#282825] px-1 font-black inline-block">_</span>
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* LEFT COLUMN: Education */}
          <div className="space-y-8">
            <h3 className="text-2xl font-black uppercase tracking-tighter text-[#282825] bg-white border-4 border-[#282825] px-4 py-2 inline-block shadow-[4px_4px_0px_0px_#282825]">
              Degree & Path
            </h3>
            
            <div className="relative group mt-4">
              <div className="absolute inset-0 bg-[#F7CB45] translate-x-[8px] translate-y-[8px] group-hover:translate-x-[12px] group-hover:translate-y-[12px] transition-all" />
              
              <div className="relative z-10 border-4 border-[#282825] bg-[#F9F5F2] p-8 md:p-10 transition-transform group-hover:-translate-x-1 group-hover:-translate-y-1">
                <span className="text-sm font-black text-white bg-[#282825] px-3 py-1 uppercase tracking-widest border-2 border-[#282825]">Class of 23 - 27</span>
                <h4 className="text-3xl md:text-4xl font-black uppercase mt-6 text-[#282825] leading-none mb-4">KIET Group of Institutions</h4>
                <p className="text-xl font-bold text-[#282825]/80 uppercase">Bachelor of Technology • CS</p>
                
                <div className="mt-10 flex flex-wrap items-center gap-6">
                  <div className="px-6 py-3 bg-[#F7CB45] text-[#282825] text-lg font-black uppercase border-4 border-[#282825] shadow-[4px_4px_0px_0px_#282825] -rotate-2">
                    CGPA 8.1 / 10.0
                  </div>
                  <span className="text-sm font-black text-[#282825]/60 uppercase tracking-widest border-b-2 border-[#282825]/30 pb-1">Ghaziabad, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Achievements */}
          <div className="space-y-8">
            <h3 className="text-2xl font-black uppercase tracking-tighter text-[#282825] bg-white border-4 border-[#282825] px-4 py-2 inline-block shadow-[4px_4px_0px_0px_#282825]">
              Milestones
            </h3>

            <div className="space-y-6 mt-4">
              {/* Achievement 1 */}
              <div className="relative group bg-white border-4 border-[#282825] p-6 flex flex-col sm:flex-row gap-6 hover:-translate-y-1 hover:translate-x-1 transition-transform shadow-[4px_4px_0px_0px_#282825]">
                <div className="flex-shrink-0 w-16 h-16 bg-[#282825] text-white flex items-center justify-center font-black text-2xl border-4 border-[#282825]">
                  EY
                </div>
                <div>
                  <h4 className="text-xl md:text-2xl font-black uppercase text-[#282825] leading-none mb-2">EY Techathon 6.0</h4>
                  <p className="text-sm font-black text-[#B095FF] uppercase tracking-wide bg-[#282825] px-2 py-1 inline-block border-2 border-[#282825]">Top 4k global participants</p>
                </div>
              </div>

              {/* Achievement 2 */}
              <div className="relative group bg-white border-4 border-[#282825] p-6 flex flex-col sm:flex-row gap-6 hover:-translate-y-1 hover:translate-x-1 transition-transform shadow-[4px_4px_0px_0px_#282825]">
                <div className="flex-shrink-0 w-16 h-16 bg-[#F7CB45] text-[#282825] flex items-center justify-center font-black text-2xl border-4 border-[#282825]">
                  LD
                </div>
                <div>
                  <h4 className="text-xl md:text-2xl font-black uppercase text-[#282825] leading-none mb-2">Placement Coord.</h4>
                  <p className="text-sm font-black text-[#F7CB45] uppercase tracking-wide bg-[#282825] px-2 py-1 inline-block border-2 border-[#282825]">Led mock interviews (100+)</p>
                </div>
              </div>

              {/* Achievement 3 */}
              <div className="relative group bg-[#282825] border-4 border-[#282825] p-6 flex flex-col sm:flex-row gap-6 hover:-translate-y-1 hover:translate-x-1 transition-transform shadow-[4px_4px_0px_0px_#F7CB45]">
                <div className="flex-shrink-0 w-16 h-16 bg-white text-[#282825] flex items-center justify-center font-black text-2xl border-4 border-[#282825] rotate-3">
                  ST
                </div>
                <div>
                  <h4 className="text-xl md:text-2xl font-black uppercase text-white leading-none mb-2">Hackathons</h4>
                  <p className="text-sm font-black text-[#282825] uppercase tracking-wide bg-[#F7CB45] px-2 py-1 inline-block border-2 border-[#282825]">SIH & TATA Imagination</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}