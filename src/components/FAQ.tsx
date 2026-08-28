import { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, BarChart3 } from 'lucide-react';

const FAQS = [
  {
    question: "What are the main advocacy goals of Accountability QLD?",
    answer: "Our primary goal is systemic child protection reform in Queensland. We advocate for fully independent complaint review mechanisms, mandatory written and evidence-based justifications (such as s38 limitations) before any contact reductions, clearly defined pathways out of the 'rehabilitation' loop once final guardianship orders are made, and the strict enforcement of the Aboriginal Child Placement Principle."
  },
  {
    question: "Why is the focus so heavily on the Aboriginal Child Placement Principle?",
    answer: "Cultural connection is a statutory right, yet systemic failure disproportionately impacts First Nations families. Statistic: While Aboriginal and Torres Strait Islander children make up only around 8% of the child population in Queensland, they represent approximately 43% of children in out-of-home care. Upholding this principle ensures children remain connected to their identity, kin, and country."
  },
  {
    question: "What does the term 'shifting goalposts' mean?",
    answer: "It refers to the harmful pattern where parents complete all departmental requirements—such as drug tests, psychological assessments, and parenting programs—only to be met with new, undocumented demands. Instead of progressing toward reunification or standard contact rights, families are kept in a state of perpetual probation without a defined completion point."
  },
  {
    question: "Why is an independent complaint review body necessary?",
    answer: "Currently, complaints are often investigated by the very same regional offices that made the disputed decisions. Statistic: Due to this closed-loop internal review system, an overwhelming majority of procedural complaints are dismissed or handled without resulting in any change. A fully independent, external oversight body is essential to ensure procedural fairness and genuine accountability."
  },
  {
    question: "How can I support these reform efforts?",
    answer: "Every voice strengthens the case for change. You can help by signing our petition, sharing your own experiences in our moderated Guest Voices section, circulating the Handbook to affected families, and raising these statistics and goals with your local Member of Parliament."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="page-section py-24 md:py-32 px-4 bg-desert">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-6 mb-16 md:mb-20">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-ochre/20 to-ochre/40 flex items-center justify-center flex-shrink-0 shadow-md">
            <HelpCircle className="text-ochre-dark" size={32} />
          </div>
          <div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-ink mb-2">Frequently Asked Questions</h2>
            <p className="text-lg md:text-xl text-earth-light">Advocacy goals, systemic facts, and the path to reform</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-12 sacred-border">
          <div className="space-y-6 md:space-y-8">
            {FAQS.map((faq, index) => (
              <div 
                key={index} 
                className={`border-2 rounded-xl transition-all duration-300 ${
                  openIndex === index ? 'border-ochre bg-ochre/5' : 'border-earth/20 bg-white hover:border-ochre/50'
                }`}
              >
                <button 
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 md:p-6 text-left focus:outline-none cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <h4 className={`text-xl font-bold ${openIndex === index ? 'text-ochre-dark' : 'text-ink'}`}>
                      {faq.question}
                    </h4>
                  </div>
                  {openIndex === index ? (
                    <ChevronUp className="text-ochre flex-shrink-0" size={24} />
                  ) : (
                    <ChevronDown className="text-earth-light flex-shrink-0" size={24} />
                  )}
                </button>
                
                <div 
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    openIndex === index ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="p-5 md:p-6 pt-0 text-earth text-lg leading-relaxed border-t border-ochre/10 mt-2">
                    {faq.answer.includes('Statistic:') ? (
                      <>
                        {faq.answer.split('Statistic:')[0]}
                        <div className="mt-4 p-4 bg-desert border-l-4 border-alert/80 rounded-r-lg flex gap-3 items-start shadow-inner">
                          <BarChart3 className="text-alert shrink-0 mt-1" size={20} />
                          <span className="font-medium text-ink">{faq.answer.split('Statistic:')[1].trim()}</span>
                        </div>
                      </>
                    ) : (
                      faq.answer
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
