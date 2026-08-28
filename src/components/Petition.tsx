import React, { useState } from 'react';
import { ScrollText, HeartHandshake, CheckCircle, Share2 } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';

export default function Petition() {
  const [submitted, setSubmitted] = useState(false);
  const [signatureCount, setSignatureCount] = useState(1247);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setSignatureCount(prev => prev + 1);
  };

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Link copied to clipboard!');
  };

  return (
    <section id="petition" className="page-section py-24 md:py-32 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-6 mb-16 md:mb-20 flex-col md:flex-row text-center md:text-left">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-ochre/20 to-ochre/40 flex items-center justify-center flex-shrink-0 shadow-md">
            <ScrollText className="text-ochre-dark" size={40} />
          </div>
          <div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-ink mb-3">Petition for Change</h2>
            <p className="text-lg md:text-xl text-earth-light">Stand with families — demand fairness, transparency, and accountability</p>
          </div>
        </div>

        <div className="bg-desert rounded-3xl shadow-2xl p-8 md:p-14 sacred-border mb-12 md:mb-16">
          <h3 className="font-display text-2xl md:text-3xl lg:text-4xl text-ink mb-10 text-center leading-tight">To the Queensland Government, Parliament, and Minister for Child Safety</h3>
          
          <div className="space-y-8 text-earth leading-relaxed mb-12 text-lg">
            <p className="font-semibold text-xl text-center text-ink">We, the undersigned, call upon the Queensland Government to enact meaningful reform to ensure fairness, cultural integrity, and genuine accountability for all families navigating the child protection system.</p>
            
            <hr className="border-ochre/20 my-6" />
            
            <p><strong>WHEREAS:</strong></p>
            <ul className="list-disc pl-8 space-y-3 mb-6">
              <li>Aboriginal and Torres Strait Islander children are removed from family at rates vastly disproportionate to their population share — a national crisis that demands urgent remedy</li>
              <li>Parents who complete all case-plan requirements and assessments may nonetheless find contact with their children progressively restricted without written, evidence-based justification or independent review</li>
              <li>Once final guardianship orders are made, there is no statutory basis for treating parents as being on perpetual "probation" or subject to ongoing "rehabilitation" requirements that have no defined endpoint</li>
              <li>Complaints are routinely investigated internally by the very department whose decisions are being challenged — creating a reasonable apprehension of bias and denying genuine procedural fairness</li>
              <li>Decisions that sever family and cultural connection must be transparent, evidence-based, and subject to independent oversight</li>
            </ul>

            <p><strong>WE THEREFORE PETITION FOR THE FOLLOWING FIVE CRITICAL REFORMS:</strong></p>
            <ol className="list-decimal pl-8 space-y-4 mb-6">
              <li className="font-medium"><span className="text-ochre-dark font-bold">Independent Complaint Review:</span> Establish an independent, external body — fully separate from the Department — to investigate complaints about decision-making, procedural fairness, and contact restrictions</li>
              <li className="font-medium"><span className="text-ochre-dark font-bold">Written Justification for Contact Restrictions:</span> Any reduction or restriction of parental contact must be accompanied by a written, evidence-based s38 limitations analysis — provided to the parent within 14 days</li>
              <li className="font-medium"><span className="text-ochre-dark font-bold">Defined Pathways & Completion Points:</span> Every case plan must state clear, measurable outcomes and a date for review — with a presumption of increased contact upon completion of requirements, unless evidence-based concerns are proven</li>
              <li className="font-medium"><span className="text-ochre-dark font-bold">Uphold the Aboriginal Child Placement Principle:</span> Cultural connection is not optional — it is a statutory right. Contact restrictions that weaken cultural ties must receive higher-level, independent approval</li>
              <li className="font-medium"><span className="text-ochre-dark font-bold">Distinguish Interim from Final Orders:</span> Clarify policy and legislation so that once final guardianship orders are made, the "rehabilitation" framework does not continue indefinitely without legal basis</li>
            </ol>

            <p className="text-center italic text-ochre-dark font-medium mt-8 text-xl">
              "Justice means the rules apply equally to everyone — including the system itself."
            </p>
          </div>

          {/* SIGNATURE PROGRESS */}
          <div className="bg-gradient-to-r from-desert to-ochre/5 rounded-2xl p-6 mb-8 text-center shadow-inner">
            <p className="text-4xl font-black text-ochre-dark mb-3"><span><AnimatedCounter end={signatureCount} duration={1000} /></span> signatures</p>
            <p className="text-earth-light text-lg mb-4">Goal: 2,000 signatures — every voice strengthens this call</p>
            <div className="w-full bg-ochre/20 rounded-full h-5 shadow-inner overflow-hidden">
              <div className="bg-gradient-to-r from-ochre-dark to-ochre h-5 rounded-full transition-all duration-700" style={{ width: `${(signatureCount / 2000) * 100}%` }}></div>
            </div>
            <p className="text-sm text-earth-light mt-2">{Math.round((signatureCount / 2000) * 100)}% toward our goal</p>
          </div>

          {/* SIGN PETITION FORM */}
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <h4 className="text-3xl font-bold text-ink mb-3">✍️ Add Your Name</h4>
                <p className="text-earth-light text-lg mb-6">Your name and location will be displayed publicly. Email is for verification only — never published or shared.</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <label className="block font-bold mb-3 text-ink text-lg">Full Name <span className="text-alert">*</span></label>
                  <input type="text" className="w-full px-6 py-4 border-2 border-ochre/30 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-ochre focus:border-ochre transition-all text-lg" placeholder="Your full name" required />
                </div>
                <div>
                  <label className="block font-bold mb-3 text-ink text-lg">Suburb, State <span className="text-alert">*</span></label>
                  <input type="text" className="w-full px-6 py-4 border-2 border-ochre/30 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-ochre focus:border-ochre transition-all text-lg" placeholder="e.g. Ipswich, QLD" required />
                </div>
              </div>
              
              <div>
                <label className="block font-bold mb-3 text-ink text-lg">Email Address <span className="text-alert">*</span></label>
                <input type="email" className="w-full px-6 py-4 border-2 border-ochre/30 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-ochre focus:border-ochre transition-all text-lg" placeholder="For confirmation — kept strictly private" required />
              </div>
              
              <div className="flex items-start gap-5 p-6 bg-white/60 rounded-xl border border-ochre/10">
                <input type="checkbox" id="signer-agree" className="mt-1.5 w-6 h-6 accent-ochre" required />
                <label htmlFor="signer-agree" className="text-earth text-lg leading-relaxed">
                  I have read and support this petition. I understand my name and location will be displayed publicly. 
                  <strong> I am 18 years of age or older.</strong>
                </label>
              </div>

              <button type="submit" className="flex items-center justify-center w-full bg-gradient-to-r from-ochre-dark via-ochre to-ochre-dark hover:from-ochre hover:to-ochre-light text-white py-5 rounded-xl font-bold text-xl transition-all shadow-xl hover:shadow-2xl hover:scale-[1.02] cursor-pointer mt-4">
                <HeartHandshake className="mr-3" size={28} /> Add My Voice — Sign Petition
              </button>
            </form>
          ) : (
            <div className="mt-8 p-6 bg-gradient-to-r from-safe/10 to-safe/5 border-l-4 border-safe rounded-xl animate-fade-in">
              <p className="flex items-center font-bold text-safe text-2xl mb-3">
                <CheckCircle className="mr-2" size={28} /> Thank You — Signature Recorded!
              </p>
              <p className="text-earth text-lg mb-4">Your support makes a real difference. Every signature amplifies the call for change and strengthens the case for reform.</p>
              <button onClick={copyLink} className="flex items-center bg-ochre hover:bg-ochre-light px-6 py-3 rounded-lg font-semibold transition-all shadow-md text-white cursor-pointer">
                <Share2 className="mr-2" size={20} /> Share This Page — Help It Grow
              </button>
            </div>
          )}
        </div>

        {/* RECENT SIGNATURES */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h4 className="text-2xl font-bold text-ink mb-6">Recent Signatures</h4>
          <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
            {submitted && (
              <div className="flex justify-between items-center py-3 border-b border-ochre/10 animate-fade-in">
                <span className="font-medium text-lg">Just now</span>
                <span className="text-safe flex items-center"><CheckCircle size={16} className="mr-1"/> Verified</span>
              </div>
            )}
            <div className="flex justify-between items-center py-3 border-b border-ochre/10">
              <span className="font-medium text-lg">James T. — Brisbane, QLD</span>
              <span className="text-earth-light">2 hours ago</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-ochre/10">
              <span className="font-medium text-lg">Maree C. — Townsville, QLD</span>
              <span className="text-earth-light">3 hours ago</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-ochre/10">
              <span className="font-medium text-lg">David R. — Toowoomba, QLD</span>
              <span className="text-earth-light">5 hours ago</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-ochre/10">
              <span className="font-medium text-lg">Sarah L. — Cairns, QLD</span>
              <span className="text-earth-light">6 hours ago</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-ochre/10">
              <span className="font-medium text-lg">Michael B. — Sydney, NSW</span>
              <span className="text-earth-light">8 hours ago</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
