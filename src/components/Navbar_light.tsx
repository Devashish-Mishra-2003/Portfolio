import { useState } from "react";

export default function NavbarLight() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-[#F9F5F2] text-[#282825] border-b-4 border-[#282825] sticky top-0 z-50 font-sans">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <nav className="h-20 flex items-center justify-between">
          
          <div className="flex-shrink-0 text-2xl md:text-3xl font-black uppercase tracking-tighter">
            DEVASHISH MISHRA<span className="text-[#F7CB45]">_</span>
          </div>

          <div className="flex items-center gap-6">
            
            <div className="hidden xl:flex items-center gap-8 text-sm font-black uppercase tracking-widest">
              <a href="#projects" className="py-2 border-b-4 border-transparent hover:border-[#F7CB45] transition-all">Projects</a>
              <a href="#experience" className="py-2 border-b-4 border-transparent hover:border-[#F7CB45] transition-all">Experience</a>
              <a href="#certificates" className="py-2 border-b-4 border-transparent hover:border-[#F7CB45] transition-all">Certificates</a>
              <a href="#skills" className="py-2 border-b-4 border-transparent hover:border-[#F7CB45] transition-all">Skills</a>
              <a href="#education" className="py-2 border-b-4 border-transparent hover:border-[#F7CB45] transition-all">Education</a>
            </div>

            <div className="hidden lg:block relative group inline-block">
               <span className="absolute inset-0 bg-[#282825] translate-x-[4px] translate-y-[4px] group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-150" />
               <a href="/resume_sde.pdf" download className="relative z-10 block border-2 border-[#282825] bg-[#F7CB45] px-6 py-2 text-sm font-black uppercase flex items-center gap-2 text-[#282825] transition-all duration-150">
                 RESUME <span>→</span>
               </a>
            </div>

            <button
              className="xl:hidden bg-white border-2 border-[#282825] shadow-[4px_4px_0px_0px_#282825] w-12 h-12 flex items-center justify-center font-black text-xl hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#282825] transition-all" 
              onClick={() => setOpen(!open)}
            >
              {open ? "✕" : "☰"}
            </button>
          </div>
        </nav>

        {open && (
          <div className="xl:hidden pb-10 pt-4 space-y-4 text-center border-t-4 border-[#282825] bg-[#F9F5F2]">
            <a href="#projects" onClick={() => setOpen(false)} className="block py-3 text-2xl font-black uppercase border-b-2 border-[#282825]/10">Projects</a>
            <a href="#experience" onClick={() => setOpen(false)} className="block py-3 text-2xl font-black uppercase border-b-2 border-[#282825]/10">Experience</a>
            <a href="#certificates" onClick={() => setOpen(false)} className="block py-3 text-2xl font-black uppercase border-b-2 border-[#282825]/10">Certificates</a>
            <a href="#skills" onClick={() => setOpen(false)} className="block py-3 text-2xl font-black uppercase border-b-2 border-[#282825]/10">Skills</a>
            <a href="#education" onClick={() => setOpen(false)} className="block py-3 text-2xl font-black uppercase border-b-2 border-[#282825]/10">Education</a>
            
            <div className="pt-6 lg:hidden flex justify-center pb-4">
              <div className="relative group inline-block">
                <span className="absolute inset-0 bg-[#282825] translate-x-[6px] translate-y-[6px] transition-all duration-75" />
                <a href="/resume_sde.pdf" download className="relative z-10 block border-4 border-[#282825] bg-[#F7CB45] px-10 py-4 text-xl font-black uppercase text-[#282825]">
                  Download Resume
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}