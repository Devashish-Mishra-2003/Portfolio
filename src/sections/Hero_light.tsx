import { useTypewriter } from "../hooks/useTypewriter";
// Removed unused import

export default function HeroLight() {
  const headline = "I build intelligent systems\nand production-ready software.";
  const { displayed, done } = useTypewriter(headline, 30);

  return (
    <section className="bg-[#F9F5F2] text-[#282825] font-sans pb-24 pt-32 lg:min-h-screen flex items-center border-b-2 border-[#282825]">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          
          {/* LEFT: Text Content */}
          <div className="max-w-3xl flex-1">
            <div className="mb-8 inline-block">
              <span className="px-4 py-2 border-2 border-[#282825] bg-[#F7CB45] text-sm font-black uppercase tracking-widest shadow-[4px_4px_0px_0px_#282825]">
                Available for Internships 2026
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tighter leading-[1.05] whitespace-pre-line mb-6">
              {displayed}
              <span
                className={`
                  inline-block align-baseline ml-2
                  w-[0.4ch] h-[0.8em] bg-[#F7CB45] border-2 border-[#282825]
                  ${done ? "animate-pulse" : ""}
                `}
              />
            </h1>

            <div className="flex flex-wrap gap-3 text-base md:text-lg font-bold uppercase tracking-wide mb-6">
              <span className="bg-white border-2 border-[#282825] px-3 py-1 shadow-[2px_2px_0px_0px_#282825]">AI / ML</span>
              <span className="bg-white border-2 border-[#282825] px-3 py-1 shadow-[2px_2px_0px_0px_#282825]">Backend</span>
              <span className="bg-white border-2 border-[#282825] px-3 py-1 shadow-[2px_2px_0px_0px_#282825]">Full-Stack</span>
            </div>
            
            <p className="text-lg md:text-xl text-[#282825]/80 font-medium max-w-2xl leading-relaxed mb-10">
              Building scalable infrastructure and intelligent models with clean, production-grade engineering. Focused on high-impact systems.
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
              <a
                href="https://github.com/Devashish-Mishra-2003"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-3 border-2 border-[#282825] bg-white px-8 py-4 text-lg font-black uppercase hover:bg-[#F7CB45] transition-colors shadow-[6px_6px_0px_0px_#282825] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_#282825]"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/devashish-mishra-b09157295"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-3 border-2 border-[#282825] bg-[#282825] text-white px-8 py-4 text-lg font-black uppercase hover:bg-white hover:text-[#282825] transition-colors shadow-[6px_6px_0px_0px_#F7CB45] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_#F7CB45]"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                LinkedIn
              </a>
            </div>
          </div>

          {/* RIGHT: Image / Visual with Neubrutalist styling */}
          <div className="flex-1 w-full max-w-[280px] lg:max-w-[340px] relative mt-16 md:mt-20 lg:mt-0 mx-auto">
            
            {/* The Main Shape (Rounded Pink Container) */}
            <div className="relative bg-[#FF8BE6] border-[5px] border-[#282825] shadow-[8px_8px_0px_0px_#282825] rounded-[32px] pt-16 overflow-hidden group flex justify-center items-end h-[350px] lg:h-[400px]">
              {/* The Image (Greyscale, bottom-aligned) */}
              <img 
                src="/image.jpg" 
                alt="Devashish Mishra" 
                className="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-500 origin-bottom group-hover:scale-[1.02]"
              />
            </div>

            {/* Floating Top Right Name Badge Group (Simple Pill) */}
            <div className="absolute -top-4 right-4 z-10 group-hover:-translate-y-1 transition-transform">
              <div className="bg-[#B095FF] border-[4px] border-[#282825] px-6 py-2 shadow-[4px_4px_0px_0px_#282825] rounded-full rotate-3">
                <span className="font-black text-lg text-[#282825] tracking-wide">Devashish</span>
              </div>
            </div>

            {/* Floating Right Yellow Eye Graphic */}
            <div className="absolute top-1/2 -right-12 bg-[#F7CB45] border-[4px] border-[#282825] rounded-full p-3 shadow-[4px_4px_0px_0px_#282825] rotate-[10deg] z-10 hidden md:flex items-center justify-center group-hover:rotate-[-5deg] transition-transform">
              {/* Eye SVG */}
              <svg className="w-10 h-10 text-[#282825]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>

            {/* Floating Bottom Status / Position Badge */}
            <div className="absolute -bottom-6 right-4 bg-[#71E0B3] border-[4px] border-[#282825] px-5 py-2 shadow-[4px_4px_0px_0px_#282825] rounded-full rotate-[-2deg] z-10 flex items-center justify-center gap-2 group-hover:-rotate-0 transition-transform">
              <span className="flex-shrink-0 w-4 h-4 rounded-full bg-white border-[2.5px] border-[#282825] flex items-center justify-center">
                <svg className="w-2.5 h-2.5 text-[#282825]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="5"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
              </span>
              <span className="font-black text-[13px] text-[#282825] uppercase tracking-wide">Engineer</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}