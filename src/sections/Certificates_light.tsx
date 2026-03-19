import { useTypewriter } from "../hooks/useTypewriter";

export default function CertificatesLight() {
  const { displayed } = useTypewriter(
    "Verified credentials and professional certifications. These validate my expertise across AI, Cloud, and Database systems."
  );

  const certs = [
    { title: "AWS Certified AI Practitioner", issuer: "Amazon Web Services", date: "Jan 2026", link: "https://www.credly.com/badges/9309aea4-5604-4c0d-b2e3-2d4ca5650b42/public_url" },
    { title: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", date: "Jan 2026", link: "https://www.credly.com/badges/c1adfcb5-c7cd-43ec-b338-d7ce2b6fa1d0/public_url" },
    { title: "Database Programming with SQL", issuer: "Oracle Academy", date: "Dec 2025", link: "https://drive.google.com/file/d/1KV2eHQgDGsp83hAy67stXR6fjYX4pJRZ/view" },
    { title: "Palo Alto Cybersecurity Academy", issuer: "Palo Alto Academy", date: "Jun 2025", link: "#" },
  ];

  return (
    <section id="certificates" className="bg-[#F9F5F2] py-24 font-sans border-b-4 border-[#282825]">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">

        <div className="inline-block bg-white px-6 py-2 border-4 border-[#282825] mb-8 shadow-[6px_6px_0px_0px_#282825] -rotate-2">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-[#282825]">
              Credentials
            </h2>
        </div>

        <p className="text-xl md:text-2xl font-bold text-[#282825]/80 max-w-3xl min-h-[5rem] leading-relaxed mb-16">
          {displayed}
          <span className="animate-pulse ml-2 text-white bg-[#282825] px-1 font-black inline-block">_</span>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {certs.map((cert, index) => (
            <div key={index} className="relative group">
              {/* Shadow */}
              <div className="absolute inset-0 bg-[#282825] translate-x-[6px] translate-y-[6px] group-hover:translate-x-[10px] group-hover:translate-y-[10px] transition-all" />
              
              <div className="relative z-10 bg-white border-4 border-[#282825] p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 transition-transform group-hover:-translate-x-1 group-hover:-translate-y-1">
                
                <div className="flex items-center gap-6">
                  {/* Decorative "Seal" Icon */}
                  <div className="flex-shrink-0 w-16 h-16 bg-[#F7CB45] border-4 border-[#282825] flex items-center justify-center rotate-3 shadow-[2px_2px_0px_0px_#282825]">
                    <svg className="w-8 h-8 text-[#282825]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  </div>

                  <div>
                    <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight text-[#282825] leading-none mb-2">
                      {cert.title}
                    </h3>
                    <p className="text-xs font-black text-[#282825]/60 uppercase tracking-widest">
                      {cert.issuer} • {cert.date}
                    </p>
                  </div>
                </div>

                <a 
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full md:w-auto text-center px-6 py-3 bg-[#282825] text-white text-sm font-black uppercase tracking-widest border-2 border-[#282825] hover:bg-[#F7CB45] hover:text-[#282825] transition-colors whitespace-nowrap"
                >
                  Verify
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}