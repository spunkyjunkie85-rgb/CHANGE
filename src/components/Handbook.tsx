import { useState } from 'react';
import { BookOpen, Download, ChevronDown, ChevronUp, FileText } from 'lucide-react';

const HANDBOOK_CHAPTERS = [
  {
    title: "Part 1: Your Rights & The Law",
    content: `When navigating the child protection system, knowledge is your strongest shield. The system operates under the Child Protection Act 1999 (Qld) and must comply with the Human Rights Act 2019 (Qld). You have the right to procedural fairness, the right to be heard, and the right to receive written reasons for decisions that affect your family. Never accept verbal justifications for restrictions on your parental rights—always request them in writing. Understanding the legal framework is the first step in holding the department accountable.`
  },
  {
    title: "Part 2: The Aboriginal Child Placement Principle",
    content: `For Aboriginal and Torres Strait Islander families, cultural connection is not an optional extra; it is a statutory right. The Aboriginal Child Placement Principle mandates that children must be kept connected to their family, community, culture, and country. If contact is being restricted in a way that severs this connection, the department is failing its legislative duty. You have the right to demand that cultural support plans are not just written, but actively implemented and respected.`
  },
  {
    title: "Part 3: Navigating Case Plans & 'Rehabilitation'",
    content: `A common systemic issue is the phenomenon of 'shifting goalposts.' Parents may complete all required drug tests, counselling, and assessments, only to be met with new, undefined requirements. It is crucial to document everything. Keep a paper trail of every completed requirement. Be aware that once final guardianship orders are made, the legal basis for treating parents as being on indefinite 'rehabilitation' changes. You are not a perpetual client on probation; you are a parent with legal contact rights.`
  },
  {
    title: "Part 4: Lodging Complaints & Escalation",
    content: `When the system fails, you must challenge it formally. Start by lodging a detailed complaint with the department. Be prepared for the internal review to uphold the original decision—this is a known systemic flaw. Do not be discouraged. Once the internal process is exhausted, escalate your complaint to the Queensland Ombudsman or the Crime and Corruption Commission (CCC) if misconduct is involved. Your documented trail of evidence will be your most valuable asset during independent reviews.`
  }
];

export default function Handbook() {
  const [openChapter, setOpenChapter] = useState<number | null>(0);

  const handleDownload = () => {
    // Generate a text version of the handbook for download
    let content = "ACCOUNTABILITY QLD - PARENTS & FAMILIES HANDBOOK\n\n";
    content += "The Land Remembers. The Truth Cannot Be Silenced.\n\n";
    content += "================================================\n\n";
    
    HANDBOOK_CHAPTERS.forEach((chapter, index) => {
      content += `${chapter.title}\n`;
      content += `${'-'.repeat(chapter.title.length)}\n`;
      content += `${chapter.content}\n\n`;
    });
    
    content += "================================================\n";
    content += "Disclaimer: This handbook is created in the public interest to document systemic issues. It is not legal advice.\n";

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Accountability_QLD_Handbook.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section id="handbook" className="page-section py-24 md:py-32 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-20">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-ochre/20 to-ochre/40 flex items-center justify-center flex-shrink-0 shadow-md">
              <BookOpen className="text-ochre-dark" size={32} />
            </div>
            <div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-ink">The Handbook</h2>
              <p className="text-lg md:text-xl text-earth-light mt-2">A guide to your rights, the law, and systemic accountability</p>
            </div>
          </div>
          
          <button 
            onClick={handleDownload}
            className="flex items-center justify-center gap-2 bg-earth hover:bg-earth-dark text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl cursor-pointer whitespace-nowrap"
          >
            <Download size={20} />
            <span>Download Guide (.txt)</span>
          </button>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-10 sacred-border">
          <div className="mb-12 text-center">
            <h3 className="font-display text-3xl text-ink mb-6">Navigating the System</h3>
            <p className="text-earth text-lg max-w-2xl mx-auto leading-relaxed">
              This handbook compiles hard-learned lessons, legal frameworks, and practical advice for families dealing with the child protection system. Read it online below or download a copy for your records.
            </p>
          </div>

          <div className="space-y-6 md:space-y-8">
            {HANDBOOK_CHAPTERS.map((chapter, index) => (
              <div 
                key={index} 
                className={`border-2 rounded-xl transition-all duration-300 ${
                  openChapter === index ? 'border-ochre bg-ochre/5' : 'border-earth/20 bg-white hover:border-ochre/50'
                }`}
              >
                <button 
                  onClick={() => setOpenChapter(openChapter === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 md:p-6 text-left focus:outline-none cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg ${openChapter === index ? 'bg-ochre text-white' : 'bg-earth/10 text-earth'}`}>
                      <FileText size={20} />
                    </div>
                    <h4 className={`text-xl font-bold ${openChapter === index ? 'text-ochre-dark' : 'text-ink'}`}>
                      {chapter.title}
                    </h4>
                  </div>
                  {openChapter === index ? (
                    <ChevronUp className="text-ochre flex-shrink-0" size={24} />
                  ) : (
                    <ChevronDown className="text-earth-light flex-shrink-0" size={24} />
                  )}
                </button>
                
                <div 
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    openChapter === index ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="p-5 md:p-6 pt-0 text-earth text-lg leading-relaxed border-t border-ochre/10 mt-2">
                    {chapter.content}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 p-6 bg-earth-dark rounded-xl text-white text-center">
            <p className="font-semibold text-lg mb-2">Need professional legal advice?</p>
            <p className="text-gray-300 mb-4">This handbook is an advocacy resource, not a substitute for legal counsel.</p>
            <a href="#resources" className="inline-flex items-center text-ochre-light hover:text-white transition-colors font-bold underline underline-offset-4">
              Visit our Resources page for official contacts
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
