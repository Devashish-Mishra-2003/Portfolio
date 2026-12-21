import { useState, useEffect } from "react";

// --- ORIGINAL COMPONENTS ---
import NavbarOriginal from "./components/Navbar";
import HeroOriginal from "./sections/Hero";
import ProjectsOriginal from "./sections/Projects";
import ExperienceOriginal from "./sections/Experience";
import CertificatesOriginal from "./sections/Certificates";
import SkillsOriginal from "./sections/Skills";
import EducationOriginal from "./sections/Education";
import FooterOriginal from "./sections/Footer";

// --- TERMINAL COMPONENTS ---
import NavbarTerminal from "./components/Navbar_terminal";
import HeroTerminal from "./sections/Hero_terminal";
import ProjectsTerminal from "./sections/Projects_terminal";
import ExperienceTerminal from "./sections/Experience_terminal";
import CertificatesTerminal from "./sections/Certificates_terminal";
import SkillsTerminal from "./sections/Skills_terminal";
import EducationTerminal from "./sections/Education_terminal";
import FooterTerminal from "./sections/Footer_terminal";

// --- LIGHT COMPONENTS ---
import NavbarLight from "./components/Navbar_light";
import HeroLight from "./sections/Hero_light";
import ProjectsLight from "./sections/Projects_light";
import ExperienceLight from "./sections/Experience_light";
import CertificatesLight from "./sections/Certificates_light";
import SkillsLight from "./sections/Skills_light";
import EducationLight from "./sections/Education_light";
import FooterLight from "./sections/Footer_light";

// --- RETRO (XP) COMPONENTS ---
import HeroRetro from "./sections/Hero_retro"; 

// 1. Update the Type
type ThemeType = 'original' | 'terminal' | 'light' | 'retro';
const THEMES: ThemeType[] = ['original', 'terminal', 'light', 'retro'];

function App() {
  const [theme, setTheme] = useState<ThemeType>(() => {
    const saved = localStorage.getItem("portfolio-theme");
    return saved && THEMES.includes(saved as ThemeType)
      ? (saved as ThemeType)
      : "light";
  });

  const [isFabOpen, setIsFabOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("portfolio-theme", theme);
    document.body.className = `theme-${theme}`;
  }, [theme]);

  const changeTheme = (newTheme: ThemeType) => {
    setTheme(newTheme);
    setIsFabOpen(false);
  };

  const getFabStyle = () => {
    switch(theme) {
      case 'terminal':
        return `w-14 h-14 bg-black border-2 border-[#00ff00] text-[#00ff00] shadow-[0_0_15px_rgba(0,255,0,0.3)] hover:bg-[#002200] rounded-none ${isFabOpen ? 'rotate-90' : 'rotate-0'}`;
      case 'retro':
        return `w-14 h-14 bg-[#c0c0c0] border-[3px] border-t-white border-l-white border-b-[#808080] border-r-[#808080] text-black rounded-none ${isFabOpen ? 'rotate-90 border-t-[#808080] border-l-[#808080] border-b-white border-r-white bg-[#e0e0e0]' : 'rotate-0 hover:bg-[#d0d0d0]'}`;
      case 'original':
        return `w-14 h-14 bg-[#1e1e1e] border border-white/20 text-white shadow-lg rounded-full hover:bg-[#2a2a2a] ${isFabOpen ? 'rotate-90 bg-[#333]' : 'rotate-0'}`;
      case 'light':
      default:
        return `w-16 h-16 bg-[#F7CB45] border-[4px] border-[#282825] text-[#282825] shadow-[4px_4px_0px_0px_#282825] rounded-full hover:scale-105 ${isFabOpen ? 'rotate-90 bg-[#FF8BE6]' : 'rotate-0'}`;
    }
  };

  // 2. Mapping object - Note: Retro mode handles everything in HeroRetro
  const components = {
    original: {
      Nav: NavbarOriginal,
      Hero: HeroOriginal,
      Projects: ProjectsOriginal,
      Exp: ExperienceOriginal,
      Certs: CertificatesOriginal,
      Skills: SkillsOriginal,
      Edu: EducationOriginal,
      Foot: FooterOriginal,
    },
    terminal: {
      Nav: NavbarTerminal,
      Hero: HeroTerminal,
      Projects: ProjectsTerminal,
      Exp: ExperienceTerminal,
      Certs: CertificatesTerminal,
      Skills: SkillsTerminal,
      Edu: EducationTerminal,
      Foot: FooterTerminal,
    },
    light: {
      Nav: NavbarLight,
      Hero: HeroLight,
      Projects: ProjectsLight,
      Exp: ExperienceLight,
      Certs: CertificatesLight,
      Skills: SkillsLight,
      Edu: EducationLight,
      Foot: FooterLight,
    },
    retro: {
      Nav: () => null, // No Navbar in Retro (Taskbar is inside Hero)
      Hero: HeroRetro,
      Projects: () => null, // Contained inside HeroRetro windows
      Exp: () => null,
      Certs: () => null,
      Skills: () => null,
      Edu: () => null,
      Foot: () => null,
    },
  };

  const Active = components[theme] ?? components.light;

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      theme === 'light' ? 'bg-[#F9F5F2]' : theme === 'retro' ? 'bg-[#3a6ea5]' : 'bg-black'
    }`}>
      
      <Active.Nav />
      <Active.Hero />
      <Active.Projects />
      <Active.Exp />
      <Active.Certs />
      <Active.Skills />
      <Active.Edu />
      <Active.Foot />

      {/* --- THEME SWITCHER - EXPANDING FAB PALETTE --- */}
      <div className="fixed bottom-6 right-6 z-[5000] flex flex-col items-end gap-3">
        
        {/* Expanded Theme Buttons */}
        <div className={`flex flex-col gap-3 transition-all duration-300 origin-bottom right-0 ${isFabOpen ? 'scale-100 opacity-100 translate-y-0 relative' : 'scale-50 opacity-0 translate-y-12 pointer-events-none absolute bottom-20'}`}>
          
          <button 
            onClick={() => changeTheme('retro')}
            className={`group flex items-center justify-end gap-3 hover:-translate-x-1 transition-transform`}
          >
            <span className="bg-[#282825] text-white text-xs font-black uppercase px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden sm:block shadow-[2px_2px_0px_#282825]">Retro</span>
            <div className={`w-12 h-12 rounded-full border-[3px] border-[#282825] bg-[#3a6ea5] flex items-center justify-center shadow-[3px_3px_0px_0px_#282825] ${theme === 'retro' ? 'ring-4 ring-[#F7CB45]' : ''}`} title="Retro">
               <span className="font-serif italic text-white font-bold text-xs">W95</span>
            </div>
          </button>

          <button 
            onClick={() => changeTheme('light')}
            className={`group flex items-center justify-end gap-3 hover:-translate-x-1 transition-transform`}
          >
            <span className="bg-[#282825] text-white text-xs font-black uppercase px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden sm:block shadow-[2px_2px_0px_#282825]">Modern</span>
            <div className={`w-12 h-12 rounded-full border-[3px] border-[#282825] bg-[#B095FF] flex items-center justify-center shadow-[3px_3px_0px_0px_#282825] ${theme === 'light' ? 'ring-4 ring-[#F7CB45]' : ''}`} title="Modern">
               <span className="w-4 h-4 bg-[#F7CB45] border-2 border-[#282825] rounded-sm rotate-12" />
            </div>
          </button>

          <button 
            onClick={() => changeTheme('terminal')}
            className={`group flex items-center justify-end gap-3 hover:-translate-x-1 transition-transform`}
          >
            <span className="bg-[#282825] text-white text-xs font-black uppercase px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden sm:block shadow-[2px_2px_0px_#282825]">Terminal</span>
            <div className={`w-12 h-12 rounded-full border-[3px] border-[#282825] bg-black flex items-center justify-center shadow-[3px_3px_0px_0px_#282825] ${theme === 'terminal' ? 'ring-4 ring-[#F7CB45]' : ''}`} title="Terminal">
               <span className="font-mono text-[#00ff00] font-bold tracking-tighter text-sm">{`>_`}</span>
            </div>
          </button>

          <button 
            onClick={() => changeTheme('original')}
            className={`group flex items-center justify-end gap-3 hover:-translate-x-1 transition-transform`}
          >
            <span className="bg-[#282825] text-white text-xs font-black uppercase px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden sm:block shadow-[2px_2px_0px_#282825]">Classic</span>
            <div className={`w-12 h-12 rounded-full border-[3px] border-white/30 bg-[#121010] flex items-center justify-center shadow-[3px_3px_0px_0px_rgba(255,255,255,0.2)] ${theme === 'original' ? 'ring-4 ring-white' : ''}`} title="Classic">
               <div className="w-3 h-3 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
            </div>
          </button>

        </div>

        {/* Main Floating Toggle */}
        <button 
          onClick={() => setIsFabOpen(!isFabOpen)}
          className={`relative z-50 flex items-center justify-center transition-all duration-300 active:scale-95 ${getFabStyle()}`}
          title="Themes Palette"
        >
          {isFabOpen ? (
            <svg className="w-8 h-8 currentColor" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-8 h-8 currentColor" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
            </svg>
          )}
        </button>
      </div>

      {theme === 'terminal' && (
        <div className="pointer-events-none fixed inset-0 z-[99] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] bg-[length:100%_4px,3px_100%] opacity-20" />
      )}
    </div>
  );
}

export default App;