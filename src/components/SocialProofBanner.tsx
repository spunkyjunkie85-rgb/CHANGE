import { ArrowRight } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';

export default function SocialProofBanner() {
  const initials = ['JD', 'MC', 'TR', 'SL', 'MB'];

  return (
    <div className="bg-white border-y border-ochre/20 py-12 md:py-16 shadow-sm relative z-20">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-center gap-10 text-center md:text-left">
        <div className="flex -space-x-4">
          {initials.map((init, i) => (
            <div key={i} className="w-12 h-12 rounded-full border-2 border-white bg-gradient-to-br from-ochre/80 to-ochre-dark flex items-center justify-center shadow-md text-white font-bold text-sm">
              {init}
            </div>
          ))}
          <div className="w-12 h-12 rounded-full border-2 border-white bg-earth-light flex items-center justify-center shadow-md text-white font-bold text-xs z-10">
            +1.2k
          </div>
        </div>
        
        <div className="flex-1">
          <p className="text-2xl md:text-3xl font-display font-bold text-ink">
            Join <span className="text-ochre-dark"><AnimatedCounter end={1247} /></span> supporters
          </p>
          <p className="text-earth text-lg mt-1">Demanding fairness, transparency, and accountability today.</p>
        </div>
        
        <div>
          <a href="#petition" className="bg-desert hover:bg-ochre/10 border-2 border-ochre/30 text-ochre-dark px-8 py-4 rounded-xl font-bold transition-all flex items-center gap-2 group cursor-pointer shadow-sm hover:shadow-md">
            Add your voice <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </a>
        </div>
      </div>
    </div>
  );
}
