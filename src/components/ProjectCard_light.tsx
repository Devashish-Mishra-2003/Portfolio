interface ProjectProps {
  title: string;
  description: string;
  tech: string;
  github: string;
  live?: string;
}

export default function ProjectCardLight({ title, description, tech, github, live }: ProjectProps) {
  return (
    <div className="group relative">
      {/* Background shadow */}
      <div className="absolute inset-0 bg-[#282825] translate-x-[8px] translate-y-[8px] group-hover:translate-x-[12px] group-hover:translate-y-[12px] transition-all duration-200" />
      
      {/* Main Card */}
      <div className="relative z-10 bg-white border-4 border-[#282825] p-6 h-full flex flex-col transition-transform group-hover:-translate-x-1 group-hover:-translate-y-1 duration-200">
        
        {/* Header Section */}
        <div className="flex justify-between items-start mb-6">
          <div className="bg-[#F7CB45] border-2 border-[#282825] px-3 py-1 text-xs font-black uppercase max-w-fit shadow-[2px_2px_0px_0px_#282825]">
            Featured
          </div>
          <div className="flex gap-3">
            {github && (
              <a href={github} target="_blank" rel="noopener noreferrer" className="text-[#282825] hover:text-white w-10 h-10 bg-[#F9F5F2] border-2 border-[#282825] flex items-center justify-center hover:bg-[#282825] transition-colors shadow-[2px_2px_0px_0px_#282825]">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
              </a>
            )}
            {live && (
              <a href={live} target="_blank" rel="noopener noreferrer" className="text-[#282825] hover:text-[#282825] w-10 h-10 bg-[#F9F5F2] border-2 border-[#282825] flex items-center justify-center hover:bg-[#F7CB45] transition-colors shadow-[2px_2px_0px_0px_#282825]">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
              </a>
            )}
          </div>
        </div>

        <h3 className="text-3xl font-black uppercase text-[#282825] mb-4 leading-none">{title}</h3>
        <p className="text-lg font-medium text-[#282825]/80 flex-grow mb-8">{description}</p>

        {/* Tech Stack */}
        <div className="pt-4 border-t-4 border-[#282825]">
          <p className="text-sm font-black uppercase tracking-wider text-[#282825]/60 mb-2">Built With</p>
          <p className="text-base font-bold text-[#282825]">{tech}</p>
        </div>
      </div>
    </div>
  );
}