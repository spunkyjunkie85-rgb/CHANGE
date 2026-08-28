import { Pen, Heart, History } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="page-section relative min-h-screen flex items-center py-28 px-4 overflow-hidden bg-bush-gradient">
      {/* Decorative Cultural Circles -- animated, layered */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-ochre/20 animate-pulse-soft"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-ochre/30 animate-pulse-soft" style={{ animationDelay: '0.5s' }}></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-ochre/10"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150px] h-[150px] rounded-full bg-ochre/20 animate-float-slow"></div>

      {/* Dot pattern overlay */}
      <div className="absolute inset-0 dot-pattern-dense text-earth/5 z-0"></div>
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-earth-dark/30 to-transparent z-0"></div>

      <div className="max-w-5xl mx-auto relative z-10 text-center">
        <p className="text-ochre-dark font-semibold mb-6 tracking-[0.3em] uppercase animate-fade-in">A Father's Journey • A Community's Voice</p>

        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-black text-ink mb-12 leading-tight animate-slide-up">
          The Land Remembers.<br />
          <span className="text-ochre-dark text-glow">The Children Belong.</span><br />
          And the Truth Cannot Be Silenced.
        </h1>

        {/* ═══ YOUR STORY — MAIN PAGE, HARD-HITTING, NO NAMES ═══ */}
        <div id="story" className="page-section bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-8 md:p-12 lg:p-16 sacred-border max-w-4xl mx-auto text-left animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <h2 className="font-display text-4xl text-ink mb-10 text-center">My Story</h2>

          <div className="space-y-8 text-lg md:text-xl text-earth leading-relaxed">
            <p>I am a father. My daughters are Aboriginal — connected to their land, their culture, and their people. For years, I have walked a path no parent should ever have to walk — a path where the system designed to protect children instead became the very thing that separated a family.</p>

            <p>What began as approved contact — four days, three nights each week — progressed toward reunification as the law requires. But over time, the goalposts shifted. The requirements multiplied. And contact was reduced — bit by bit, justification by justification — until I went from being a daily presence in my daughters' lives to a father visiting for an hour and a half each month.</p>

            <p>I have done everything asked of me. Drug tests, assessments, counselling, engagement — year after year after year. But when you complete the checklist, you are never told "you have succeeded." You are told "do more." When you comply, the goalposts move again.</p>

            <p>The orders were finalised. Guardianship was granted. Yet the logic of "rehabilitation" — which was never meant to apply once orders are made — continues to be applied to me as if I am still on probation. I am not a client in a program. I am a father with parental rights. And those rights have been eroded — without evidence, without proper explanation, and without genuine review.</p>

            <p>Records appear altered. Positive assessments are not acknowledged. Complaints are investigated by the very office whose decisions are being challenged — a closed loop where no finding is ever upheld, and no mistake is ever admitted. When I speak up, contact is restricted further. When I ask for evidence, I am given silence or shifting reasons.</p>

            <p className="font-semibold text-ink text-xl">This is not about one decision. This is about a pattern — a system where Aboriginal children are removed at disproportionate rates, where parents are placed in an endless cycle of compliance without restoration, and where raising concerns is treated as a behaviour problem rather than a legitimate right.</p>

            <p>I am telling this story not for sympathy, but for accountability. My daughters deserve their father. They deserve their culture. They deserve a system that is fair, transparent, and true to its own laws. And no family should ever have to fight this hard just to be heard.</p>

            <p className="text-ochre-dark font-medium italic text-center mt-12 text-2xl">
              "The land knows who we are. The children know where they come from.<br />No piece of paper can ever sever that bond."
            </p>
          </div>
        </div>

        <div className="mt-20 flex flex-wrap justify-center gap-6 md:gap-8 animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <a href="#petition" className="flex items-center bg-gradient-to-r from-ochre-dark to-ochre hover:from-ochre hover:to-ochre-dark text-white px-10 py-4 rounded-xl font-bold text-xl transition-all shadow-xl hover:shadow-2xl hover:scale-105">
            <Pen className="mr-2" size={24} /> Sign the Petition
          </a>
          <a href="#comments" className="flex items-center bg-gradient-to-r from-earth-dark to-earth hover:from-earth hover:to-earth-dark text-white px-10 py-4 rounded-xl font-bold text-xl transition-all shadow-xl hover:shadow-2xl hover:scale-105">
            <Heart className="mr-2" size={24} /> Add Your Voice
          </a>
          <a href="#timeline" className="flex items-center bg-white hover:bg-desert text-ink px-10 py-4 rounded-xl font-bold text-xl transition-all shadow-lg border-2 border-ochre/30 hover:border-ochre">
            <History className="mr-2" size={24} /> The Timeline
          </a>
        </div>
      </div>
    </section>
  );
}
