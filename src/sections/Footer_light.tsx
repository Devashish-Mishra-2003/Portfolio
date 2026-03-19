export default function FooterLight() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#F7CB45] font-sans">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-16 border-4 border-[#282825] p-8 md:p-12 bg-[#F9F5F2] shadow-[8px_8px_0px_0px_#282825]">
          
          <div className="space-y-8">
            <div className="relative group inline-block bg-[#282825] text-white p-4 border-4 border-[#282825] rotate-2 hover:rotate-0 transition-transform">
               <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none m-0">
                Devashish<br />Mishra
              </h2>
            </div>

            <div className="space-y-4 pt-4">
               <p className="text-sm font-black text-[#282825] uppercase tracking-widest bg-[#F7CB45] border-2 border-[#282825] px-3 py-1 inline-block">
                AI/ML · Backend · Fullstack
              </p>
              
              <div className="block">
                <a 
                  href="mailto:devashishmishra2003@gmail.com"
                  className="inline-flex items-center gap-3 border-4 border-[#282825] bg-white px-8 py-4 text-xl font-black uppercase text-[#282825] hover:bg-[#B095FF] transition-colors shadow-[4px_4px_0px_0px_#282825] hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
                >
                  Let's Talk →
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end gap-10 w-full md:w-auto">
            <div className="flex flex-wrap gap-4">
              <a 
                href="https://github.com/Devashish-Mishra-2003" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-4 py-2 text-sm font-black uppercase tracking-widest text-[#282825] bg-white border-2 border-[#282825] hover:bg-[#F7CB45] shadow-[2px_2px_0px_0px_#282825] transition-all"
              >
                GitHub ↗
              </a>
              <a 
                href="https://www.linkedin.com/in/devashish-mishra-b09157295/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-4 py-2 text-sm font-black uppercase tracking-widest text-[#282825] bg-white border-2 border-[#282825] hover:bg-[#F7CB45] shadow-[2px_2px_0px_0px_#282825] transition-all"
              >
                LinkedIn ↗
              </a>
            </div>
            
            <div className="flex flex-col md:items-end gap-3 mt-8 border-t-4 border-[#282825] pt-8 w-full">
              <p className="text-xs font-black text-[#282825] uppercase tracking-[0.2em] bg-white px-2 py-1 border-2 border-[#282825]">
                EST. 2026 // INDIA
              </p>
              <p className="text-xs font-black text-white uppercase tracking-[0.1em] bg-[#282825] px-2 py-1 border-2 border-[#282825]">
                © {currentYear} ALL_RIGHTS_RESERVED
              </p>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}