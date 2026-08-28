import React, { useState } from 'react';
import { MessageSquare, Check, Ban, Send } from 'lucide-react';

export default function Comments() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="comments" className="page-section py-24 md:py-32 px-4 bg-desert">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-6 mb-16 md:mb-20">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-ochre/20 to-ochre/40 flex items-center justify-center flex-shrink-0 shadow-md">
            <MessageSquare className="text-ochre-dark" size={32} />
          </div>
          <div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-ink mb-2">Guest Voices</h2>
            <p className="text-lg md:text-xl text-earth-light">A safe, moderated space — share your experience or stand in solidarity</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
          {/* GUIDELINES PANEL */}
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10 h-fit sticky top-32">
            <h3 className="text-2xl font-display font-bold text-ink mb-6">Posting Guidelines</h3>
            <ul className="space-y-5 text-earth mb-8 text-lg">
              <li className="flex gap-3 items-start"><Check className="text-safe mt-0.5 shrink-0" size={20} /> Share respectfully</li>
              <li className="flex gap-3 items-start"><Check className="text-safe mt-0.5 shrink-0" size={20} /> Offer solidarity & support</li>
              <li className="flex gap-3 items-start"><Check className="text-safe mt-0.5 shrink-0" size={20} /> Speak from your own experience</li>
              <li className="flex gap-3 items-start text-alert"><Ban className="mt-0.5 shrink-0" size={20} /> No real names or identifying details</li>
              <li className="flex gap-3 items-start text-alert"><Ban className="mt-0.5 shrink-0" size={20} /> No deflection or victim-blaming</li>
              <li className="flex gap-3 items-start text-alert"><Ban className="mt-0.5 shrink-0" size={20} /> Not legal advice — seek professional guidance</li>
            </ul>
            <p className="text-sm text-earth-light mt-4">All messages reviewed before publishing. Moderation active to protect this space.</p>
          </div>

          {/* COMMENT FORM & LIST */}
          <div className="md:col-span-2 bg-white rounded-3xl shadow-xl p-8 md:p-12">
            <h3 className="text-3xl font-display font-bold text-ink mb-8">Leave a Comment</h3>
            
            {submitted ? (
              <div className="mb-12 p-8 bg-gradient-to-r from-ochre/10 to-ochre/5 border-l-4 border-ochre rounded-xl animate-fade-in">
                <p className="font-bold text-ochre-dark text-2xl mb-3">Message Submitted for Review</p>
                <p className="text-earth text-lg">Thank you for sharing your voice. To maintain a safe space, all messages are reviewed against our guidelines before being published.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <label className="block font-bold mb-3 text-ink text-lg">Display Name (pseudonym)</label>
                  <input type="text" className="w-full px-6 py-4 border-2 border-ochre/30 bg-desert/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-ochre transition-all text-lg" placeholder="e.g. Concerned Parent — no real names please" required />
                </div>
                <div>
                  <label className="block font-bold mb-3 text-ink text-lg">Your Message</label>
                  <textarea rows={6} className="w-full px-6 py-4 border-2 border-ochre/30 bg-desert/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-ochre transition-all text-lg" placeholder="Share your experience, words of solidarity, or support — without identifying anyone." required></textarea>
                </div>
                <div className="flex items-start gap-4 p-6 bg-desert/50 rounded-xl border border-ochre/10">
                  <input type="checkbox" id="acknowledge" className="mt-1.5 w-6 h-6 accent-ochre shrink-0" required />
                  <label htmlFor="acknowledge" className="text-earth text-lg leading-relaxed">I agree to the guidelines, will not share identifying information, and understand this is a community space, not legal advice.</label>
                </div>
                <button type="submit" className="flex items-center justify-center w-full bg-gradient-to-r from-ochre-dark to-ochre hover:from-ochre hover:to-ochre-light text-white py-5 rounded-xl font-bold text-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 cursor-pointer mt-4">
                  <Send className="mr-3" size={24} /> Submit for Review
                </button>
              </form>
            )}

            <div className="mt-16 pt-12 border-t border-ochre/20">
              <h4 className="text-2xl font-display font-bold text-ink mb-8">Messages of Solidarity</h4>
              <div className="space-y-8">
                <div className="bg-desert/50 p-6 md:p-8 rounded-2xl border-l-4 border-safe shadow-sm">
                  <p className="font-bold text-ink mb-3 text-lg">Jade — Regional QLD</p>
                  <p className="text-earth text-lg leading-relaxed">Solidarity to you and your family. I have watched similar patterns unfold — shifting goalposts, never-ending requirements, and no clear path forward. It shouldn't be this hard to be a parent.</p>
                </div>
                <div className="bg-desert/50 p-6 md:p-8 rounded-2xl border-l-4 border-safe shadow-sm">
                  <p className="font-bold text-ink mb-3 text-lg">Father of Two — SEQ</p>
                  <p className="text-earth text-lg leading-relaxed">The "rehabilitation never ends" is real. Completed everything years ago. Still treated as if I'm on probation. Thank you for putting this into words — I thought I was alone.</p>
                </div>
                <div className="bg-desert/50 p-6 md:p-8 rounded-2xl border-l-4 border-safe shadow-sm">
                  <p className="font-bold text-ink mb-3 text-lg">Grandmother — Darling Downs</p>
                  <p className="text-earth text-lg leading-relaxed">This needs to be heard. Families need support, not endless obstacles. The system is supposed to help — not destroy.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
