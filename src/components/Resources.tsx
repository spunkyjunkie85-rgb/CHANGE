import React from 'react';
import { Landmark, Users, BookOpen, HeartHandshake, FileDown, AlertOctagon } from 'lucide-react';
import { jsPDF } from 'jspdf';

export default function Resources() {
  const generateAdvocacyKit = () => {
    const doc = new jsPDF();
    
    const ochreDark = '#7A4214';
    const earthDark = '#25211A';
    
    doc.setFont("helvetica", "bold");
    doc.setFontSize(24);
    doc.setTextColor(ochreDark);
    doc.text("ACCOUNTABILITY QLD", 20, 20);
    
    doc.setFontSize(14);
    doc.setTextColor(earthDark);
    doc.text("Advocacy Kit for Systemic Child Protection Reform", 20, 30);
    
    doc.setDrawColor(196, 114, 39);
    doc.setLineWidth(1);
    doc.line(20, 35, 190, 35);

    let y = 45;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text("1. The Core Issue", 20, y);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    y += 10;
    const issueText = "Aboriginal and Torres Strait Islander children are disproportionately represented in out-of-home care. Families who comply with 'rehabilitation' requirements often face shifting goalposts and progressive restriction of contact rights without independent, evidence-based justification.";
    const splitIssue = doc.splitTextToSize(issueText, 170);
    doc.text(splitIssue, 20, y);
    
    y += (splitIssue.length * 6) + 10;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text("2. Key Facts & Systemic Failures", 20, y);
    
    doc.setFont("helvetica", "normal");
    y += 10;
    const facts = [
      "• 98% Contact Reduction: Families report contact reduced to mere hours without formal assessment.",
      "• Internal Review Loop: Complaints are routinely investigated by the same office that made the decision.",
      "• Cultural Disconnection: Restrictions frequently fail to uphold the Aboriginal Child Placement Principle.",
      "• Indefinite Probation: Parents are held to 'rehabilitation' standards even after final orders are made."
    ];
    
    facts.forEach(fact => {
      const splitFact = doc.splitTextToSize(fact, 170);
      doc.text(splitFact, 20, y);
      y += (splitFact.length * 6) + 2;
    });

    y += 5;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text("3. Key Demands for Parliament", 20, y);
    
    doc.setFont("helvetica", "normal");
    y += 10;
    const demands = [
      "1. Establish a fully independent, external body to investigate child protection complaints.",
      "2. Mandate written, evidence-based justifications (s38 limitations) before any contact reduction.",
      "3. Define clear completion points for case plans so families are not on indefinite probation.",
      "4. Enforce strict adherence to the Aboriginal Child Placement Principle with higher-level oversight."
    ];
    
    demands.forEach(demand => {
      const splitDemand = doc.splitTextToSize(demand, 170);
      doc.text(splitDemand, 20, y);
      y += (splitDemand.length * 6) + 2;
    });
    
    doc.setDrawColor(196, 114, 39);
    doc.setLineWidth(0.5);
    doc.line(20, 270, 190, 270);
    
    doc.setFontSize(10);
    doc.setFont("helvetica", "italic");
    doc.text("The Land Remembers. The Truth Cannot Be Silenced. | Accountability QLD", 20, 280);

    doc.save("Accountability_QLD_Advocacy_Kit.pdf");
  };

  const generateDirtyTricksPDF = () => {
    const doc = new jsPDF();
    
    const alertDark = '#A82F28';
    const earthDark = '#25211A';
    
    doc.setFont("helvetica", "bold");
    doc.setFontSize(24);
    doc.setTextColor(alertDark);
    doc.text("ACCOUNTABILITY QLD", 20, 20);
    
    doc.setFontSize(14);
    doc.setTextColor(earthDark);
    doc.text("Systemic Tactics & 'Dirty Tricks' Guide", 20, 30);
    
    doc.setDrawColor(168, 47, 40);
    doc.setLineWidth(1);
    doc.line(20, 35, 190, 35);

    let y = 45;
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    const introText = "This document exposes common bureaucratic tactics used to delay, restrict, and frustrate parents navigating the child protection system, even when they are fully compliant with case plans.";
    const splitIntro = doc.splitTextToSize(introText, 170);
    doc.text(splitIntro, 20, y);
    
    y += (splitIntro.length * 6) + 10;

    const tactics = [
      {
        title: "1. The Shifting Goalposts",
        desc: "Parents complete all requested assessments, drug tests, and programs. Instead of progressing toward reunification, the department invents new, previously unmentioned requirements to justify keeping the case open and contact restricted."
      },
      {
        title: "2. The 'Internal Review' Loop",
        desc: "When a parent files a formal complaint about a regional office's conduct, the complaint is sent back to that exact same regional office for 'internal review'. Unsurprisingly, they find no fault with their own actions, denying the parent true procedural fairness."
      },
      {
        title: "3. The 'Indefinite Probation' Trap",
        desc: "Once final long-term guardianship orders are made, the statutory goal shifts away from 'rehabilitation'. However, the department often continues to treat the parent as a client requiring 'rehabilitation', using this invalid framework to restrict contact indefinitely."
      },
      {
        title: "4. Withholding Positive Assessments",
        desc: "Favourable independent psychological or parenting capacity reports are frequently minimized, ignored, or excluded from court materials and internal reviews, while negative historical data is endlessly recycled."
      },
      {
        title: "5. Unwritten Contact Reductions",
        desc: "Contact is slowly eroded—from weekends to days, then to supervised hours—using temporary excuses (e.g., 'carer availability'). No formal, written, evidence-based s38 limitations analysis is provided to the parent to justify the permanent reduction."
      }
    ];

    tactics.forEach(tactic => {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.text(tactic.title, 20, y);
      y += 8;
      
      doc.setFont("helvetica", "normal");
      doc.setFontSize(12);
      const splitDesc = doc.splitTextToSize(tactic.desc, 170);
      doc.text(splitDesc, 20, y);
      y += (splitDesc.length * 6) + 8;
    });
    
    doc.setDrawColor(168, 47, 40);
    doc.setLineWidth(0.5);
    doc.line(20, 270, 190, 270);
    
    doc.setFontSize(10);
    doc.setFont("helvetica", "italic");
    doc.setTextColor(earthDark);
    doc.text("The Land Remembers. The Truth Cannot Be Silenced. | Accountability QLD", 20, 280);

    doc.save("Accountability_QLD_Systemic_Tactics_Guide.pdf");
  };

  return (
    <section id="resources" className="page-section py-24 md:py-32 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-6 mb-20">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-ochre/20 to-ochre/40 flex items-center justify-center flex-shrink-0 shadow-md">
            <HeartHandshake className="text-ochre-dark" size={32} />
          </div>
          <div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-ink mb-2">Resources & Support</h2>
            <p className="text-lg md:text-xl text-earth-light">Where to find advocacy, advice, and legal information</p>
          </div>
        </div>

        {/* Downloadable Kits Area */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {/* Advocacy Kit Banner */}
          <div className="bg-gradient-to-r from-ochre-dark via-earth-dark to-ochre-dark rounded-3xl p-10 shadow-2xl text-white flex flex-col justify-between">
            <div>
              <h3 className="font-display text-3xl font-bold mb-4">Advocacy Kit</h3>
              <p className="text-lg text-gray-200 mb-8 leading-relaxed">
                A printable PDF summary of our core facts, statistics, and demands for reform. Share this document offline with your local Members of Parliament to amplify the call for justice.
              </p>
            </div>
            <button 
              onClick={generateAdvocacyKit}
              className="inline-flex items-center justify-center gap-3 bg-white hover:bg-desert text-ochre-dark px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:scale-[1.02] cursor-pointer w-full"
            >
              <FileDown size={24} />
              <span>Generate Advocacy Kit PDF</span>
            </button>
          </div>

          {/* Dirty Tricks Guide Banner */}
          <div className="bg-gradient-to-r from-alert via-earth-dark to-alert rounded-3xl p-10 shadow-2xl text-white flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <AlertOctagon className="text-white" size={32} />
                <h3 className="font-display text-3xl font-bold">Systemic Tactics Guide</h3>
              </div>
              <p className="text-lg text-gray-200 mb-8 leading-relaxed">
                Download the "Dirty Tricks" PDF. This document exposes the common bureaucratic tactics used to delay, restrict, and frustrate parents, including the "shifting goalposts" and internal review loops.
              </p>
            </div>
            <button 
              onClick={generateDirtyTricksPDF}
              className="inline-flex items-center justify-center gap-3 bg-white hover:bg-desert text-alert px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:scale-[1.02] cursor-pointer w-full"
            >
              <FileDown size={24} />
              <span>Download "Dirty Tricks" PDF</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-10 lg:gap-12">
          <div className="bg-desert/50 rounded-3xl shadow-xl p-10 card-lift border border-ochre/10">
            <Landmark className="text-ochre-dark mb-6" size={56} />
            <h3 className="text-2xl font-bold text-ink mb-5">Official Bodies</h3>
            <ul className="space-y-4 text-earth text-lg">
              <li><strong>Queensland Ombudsman</strong><br/><span className="text-earth-light text-base">ombudsman.qld.gov.au</span></li>
              <li><strong>Crime & Corruption Commission</strong><br/><span className="text-earth-light text-base">ccc.qld.gov.au</span></li>
              <li><strong>QCAT</strong><br/><span className="text-earth-light text-base">qcat.qld.gov.au</span></li>
              <li><strong>Legal Aid Queensland</strong><br/><span className="text-earth-light text-base">legalaid.qld.gov.au</span></li>
            </ul>
          </div>

          <div className="bg-desert/50 rounded-3xl shadow-xl p-10 card-lift border border-ochre/10">
            <Users className="text-ochre-dark mb-6" size={56} />
            <h3 className="text-2xl font-bold text-ink mb-5">Community Support</h3>
            <ul className="space-y-4 text-earth text-lg">
              <li><strong>Community Legal Centres Queensland</strong></li>
              <li><strong>Indigenous Family Violence Legal Service</strong><br/><span className="text-earth-light text-base">1800 887 094</span></li>
              <li><strong>Queensland Law Society</strong><br/><span className="text-earth-light text-base">Find a Lawyer service</span></li>
              <li><strong>Family advocacy & peer support groups</strong></li>
            </ul>
          </div>

          <div className="bg-desert/50 rounded-3xl shadow-xl p-10 card-lift border border-ochre/10">
            <BookOpen className="text-ochre-dark mb-6" size={56} />
            <h3 className="text-2xl font-bold text-ink mb-5">Legislation & Guides</h3>
            <ul className="space-y-4 text-earth text-lg">
              <li><em>Child Protection Act 1999 (Qld)</em></li>
              <li><em>Human Rights Act 2019 (Qld)</em></li>
              <li><em>Public Interest Disclosure Act 2010</em></li>
              <li>Independent review & complaint pathways</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
