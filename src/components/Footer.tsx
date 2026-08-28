import React, { useState } from 'react';
import { Mail, CheckCircle } from 'lucide-react';

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
  };

  return (
    <footer id="full-disclaimer" className="bg-earth-dark text-white py-24 md:py-32 px-4 border-t-8 border-ochre-dark">
      <div className="max-w-5xl mx-auto">
        {/* Newsletter Subscription */}
        <div className="bg-earth rounded-3xl p-10 md:p-16 mb-24 shadow-2xl border border-ochre/20">
          <div className="text-center mb-10">
            <div className="w-16 h-16 rounded-full bg-ochre/20 flex items-center justify-center mx-auto mb-5">
              <Mail className="text-ochre-light" size={32} />
            </div>
            <h3 className="font-display text-3xl md:text-4xl font-bold mb-3">Stay Updated</h3>
            <p className="text-gray-200 text-lg">Join our mailing list to receive updates on our advocacy progress, upcoming actions, and community news.</p>
          </div>
          
          {subscribed ? (
            <div className="bg-safe/20 border-l-4 border-safe rounded-xl p-6 text-center animate-fade-in">
              <CheckCircle className="mx-auto text-safe mb-3" size={32} />
              <p className="font-bold text-xl text-white mb-1">Thank you for standing with us</p>
              <p className="text-gray-300">You've been added to our updates list.</p>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
              <input 
                type="email" 
                required 
                placeholder="Enter your email address" 
                className="flex-1 px-5 py-4 bg-earth-dark/80 border-2 border-earth-light/30 rounded-xl focus:outline-none focus:border-ochre focus:ring-1 focus:ring-ochre text-white placeholder-gray-400 transition-all"
              />
              <button 
                type="submit" 
                className="bg-gradient-to-r from-ochre-dark to-ochre hover:from-ochre hover:to-ochre-light text-white font-bold py-4 px-8 rounded-xl transition-all whitespace-nowrap shadow-xl hover:shadow-2xl cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>

        <h2 className="font-display text-3xl md:text-4xl font-bold mb-10 text-center">Legal Disclaimer & Information</h2>
        <div className="space-y-6 text-gray-300 text-lg leading-relaxed bg-earth/30 p-8 md:p-12 rounded-3xl">
          <p><strong>Purpose:</strong> This website is created in the public interest to document personal experience, raise awareness of systemic issues, and provide a community space for affected families. Matters presented reflect personal experience and allegations — all claims are referenced to official documentation where available.</p>
          <p><strong>Not Legal Advice:</strong> Nothing on this site constitutes legal advice, creates a solicitor-client relationship, or should be relied upon as a complete statement of the law. Every matter is fact-specific — obtain independent legal advice relevant to your individual circumstances.</p>
          <p><strong>Allegations & Evidence:</strong> Matters described regarding contact reductions and procedural complaints are documented in correspondence with the department, including Complaint Reference C26-2150 and previous related complaints. This platform advocates for transparent, independent review mechanisms and legislative adherence.</p>
        </div>
        <div className="mt-12 pt-8 border-t border-earth text-center text-gray-400">
          <p>© {new Date().getFullYear()} Accountability QLD. Created to demand fairness and protect families.</p>
        </div>
      </div>
    </footer>
  );
}
