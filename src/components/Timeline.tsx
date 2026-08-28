import { Route } from 'lucide-react';

export default function Timeline() {
  return (
    <section id="timeline" className="page-section py-24 md:py-32 px-4 bg-desert">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-center text-center gap-5 mb-20 md:mb-24 flex-col">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-ochre/20 to-ochre/40 flex items-center justify-center flex-shrink-0 shadow-md mb-4">
            <Route className="text-ochre-dark" size={40} />
          </div>
          <div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-ink mb-4">The Journey</h2>
            <p className="text-lg md:text-xl text-earth-light">Chronology of events — referenced to official records</p>
          </div>
        </div>

        <div className="relative border-l-4 border-ochre ml-6 md:ml-10 space-y-24 md:space-y-32">
          
          <div className="relative pl-12 md:pl-20">
            <div className="absolute -left-[14px] top-0 w-6 h-6 bg-ochre rounded-full border-4 border-desert shadow-md"></div>
            <div className="bg-white rounded-2xl shadow-xl p-8 card-lift">
              <span className="inline-block bg-gradient-to-r from-ochre/20 to-ochre/10 text-ochre-dark font-bold px-5 py-2 rounded-lg mb-5">Early 2021</span>
              <h3 className="text-2xl md:text-3xl font-bold text-ink mb-4">Family Life — Approved Contact</h3>
              <p className="text-earth text-lg mb-5">Contact lawfully established — four days, three nights per week. Reunification was the stated priority under the <em>Child Protection Act 1999</em>. The children were thriving. The path forward was clear.</p>
              <div className="bg-desert p-4 rounded-lg border-l-4 border-leaf/60">
                <strong>Reference:</strong> Department case plan records & correspondence
              </div>
            </div>
          </div>

          <div className="relative pl-12 md:pl-20">
            <div className="absolute -left-[14px] top-0 w-6 h-6 bg-ochre rounded-full border-4 border-desert shadow-md"></div>
            <div className="bg-white rounded-2xl shadow-xl p-8 card-lift">
              <span className="inline-block bg-gradient-to-r from-ochre/20 to-ochre/10 text-ochre-dark font-bold px-5 py-2 rounded-lg mb-5">December 2023</span>
              <h3 className="text-2xl md:text-3xl font-bold text-ink mb-4">Orders Finalised — System Logic Unchanged</h3>
              <p className="text-earth text-lg mb-5">Long-term guardianship orders were made. Legally, the status shifts — from "rehabilitation toward reunification" to "parent with contact rights." Yet the department continued applying the old logic — as if the orders never changed anything.</p>
              <div className="bg-desert p-4 rounded-lg border-l-4 border-alert/60">
                <strong>Concern:</strong> Post-final-order status was never properly recognised. "Rehabilitation" demands continued without legal basis.
              </div>
            </div>
          </div>

          <div className="relative pl-12 md:pl-20">
            <div className="absolute -left-[14px] top-0 w-6 h-6 bg-alert rounded-full border-4 border-desert shadow-md"></div>
            <div className="bg-white rounded-2xl shadow-xl p-8 card-lift">
              <span className="inline-block bg-gradient-to-r from-alert/20 to-alert/10 text-alert font-bold px-5 py-2 rounded-lg mb-5">2024–2025</span>
              <h3 className="text-2xl md:text-3xl font-bold text-ink mb-4">Contact Eroded — Justifications Shift</h3>
              <p className="text-earth text-lg mb-5">Contact was reduced — first to weekends, then to supervised visits, then to hours. The reasons changed — carer availability, school attendance, behaviour concerns — but no formal, evidence-based assessment was ever provided to justify the reduction.</p>
              <div className="bg-desert p-4 rounded-lg border-l-4 border-alert/60">
                <strong>Concern:</strong> Restrictions tightened without written s38 limitations analysis or independent review.
              </div>
            </div>
          </div>

          <div className="relative pl-12 md:pl-20">
            <div className="absolute -left-[14px] top-0 w-6 h-6 bg-alert rounded-full border-4 border-desert shadow-md"></div>
            <div className="bg-white rounded-2xl shadow-xl p-8 card-lift">
              <span className="inline-block bg-gradient-to-r from-alert/20 to-alert/10 text-alert font-bold px-5 py-2 rounded-lg mb-5">2025–2026</span>
              <h3 className="text-2xl md:text-3xl font-bold text-ink mb-4">Complaints Lodged — No Independent Review</h3>
              <p className="text-earth text-lg mb-5">Formal complaints raised — concerning procedural fairness, cultural connection, and decision-making integrity. Each was referred back to the same regional office whose decisions were being challenged — a built-in conflict of interest.</p>
              <div className="bg-desert p-4 rounded-lg border-l-4 border-alert/60">
                <strong>Reference:</strong> Complaint C26‑1498 — concluded internally without independent oversight
              </div>
            </div>
          </div>

          <div className="relative pl-12 md:pl-20">
            <div className="absolute -left-[14px] top-0 w-6 h-6 bg-ochre-dark rounded-full border-4 border-desert shadow-md"></div>
            <div className="bg-white rounded-2xl shadow-xl p-8 card-lift">
              <span className="inline-block bg-gradient-to-r from-ochre/20 to-ochre/10 text-ochre-dark font-bold px-5 py-2 rounded-lg mb-5">July–August 2026</span>
              <h3 className="text-2xl md:text-3xl font-bold text-ink mb-4">Comprehensive Complaint — C26‑2150</h3>
              <p className="text-earth text-lg mb-5">A 15‑allegation complaint was lodged — procedural unfairness, retaliatory restrictions, record‑keeping concerns, cultural disconnection, and denial of independent review. The Preliminary Outcome Response arrived August 20 — again, an internal review.</p>
              <div className="bg-desert p-4 rounded-lg border-l-4 border-water/60">
                <strong>Status:</strong> Active matter — escalation to Ombudsman and independent oversight being pursued
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
