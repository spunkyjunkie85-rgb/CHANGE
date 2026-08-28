import { useState } from 'react';
import { MapPin, Users, AlertTriangle, ChevronRight, Info } from 'lucide-react';

const REGIONS = [
  {
    id: 'cairns',
    name: 'Cairns & Far North',
    cx: 270, 
    cy: 140,
    stat: 'Vast Travel Distances',
    description: 'Families in remote communities are forced to travel hundreds of kilometers for supervised contact, placing immense financial and emotional strain on parents and eroding children’s connection to kin and Country.',
    icon: <MapPin className="text-ochre-dark" size={24} />
  },
  {
    id: 'townsville',
    name: 'Townsville',
    cx: 290, 
    cy: 200,
    stat: 'High Youth Overrepresentation',
    description: 'Significant overrepresentation of First Nations youth in out-of-home care. The region struggles with enforcing the Aboriginal Child Placement Principle, often placing children outside their cultural groups.',
    icon: <Users className="text-ochre-dark" size={24} />
  },
  {
    id: 'mount_isa',
    name: 'Mount Isa & Gulf',
    cx: 130, 
    cy: 230,
    stat: 'Deep Isolation',
    description: 'Severe lack of independent oversight services and support programs. Families face "rehabilitation" requirements that are practically impossible to fulfill due to the absence of local medical and psychological facilities.',
    icon: <AlertTriangle className="text-ochre-dark" size={24} />
  },
  {
    id: 'rockhampton',
    name: 'Rockhampton & Central QLD',
    cx: 340, 
    cy: 330,
    stat: 'Internal Review Loop',
    description: 'A hotspot for procedural complaints where the "internal review loop" is highly visible. Complaints about regional office decisions are repeatedly dismissed by the very same decision-makers.',
    icon: <Info className="text-ochre-dark" size={24} />
  },
  {
    id: 'darling_downs',
    name: 'Darling Downs',
    cx: 360, 
    cy: 450,
    stat: 'Shifting Goalposts',
    description: 'High rates of families reporting "shifting goalposts"—where parents complete all required parenting and rehabilitation programs, only to be met with undocumented new demands to prevent reunification.',
    icon: <AlertTriangle className="text-ochre-dark" size={24} />
  },
  {
    id: 'brisbane',
    name: 'Brisbane & SEQ',
    cx: 385, 
    cy: 480,
    stat: 'Systemic Bottlenecks',
    description: 'The administrative center. While services are abundant, bureaucratic delays and rigid, risk-averse policies create massive backlogs, trapping children in the system indefinitely while parents await basic assessments.',
    icon: <Users className="text-ochre-dark" size={24} />
  }
];

export default function RegionalMap() {
  const [activeRegion, setActiveRegion] = useState(REGIONS[5]); // Default to Brisbane

  return (
    <section className="page-section py-24 md:py-32 px-4 bg-white relative overflow-hidden">
      {/* Background ambient shape */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-desert/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20 md:mb-24 max-w-3xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-ink mb-8">Regional Impact Map</h2>
          <p className="text-lg md:text-xl text-earth leading-relaxed">
            The child protection crisis isn't isolated. Across Queensland, families face distinct but connected systemic failures—from extreme isolation to bureaucratic stonewalling.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center justify-center">
          
          {/* Interactive SVG Map */}
          <div className="w-full max-w-[450px] relative">
            <svg 
              viewBox="0 0 500 550" 
              className="w-full h-auto drop-shadow-xl"
              style={{ filter: 'drop-shadow(0 20px 30px rgba(122, 66, 20, 0.1))' }}
            >
              {/* QLD Base Polygon */}
              <path 
                d="M 230,20 
                   L 250,80
                   L 270,140 
                   L 290,200 
                   L 320,280 
                   L 340,330 
                   L 370,410 
                   L 395,460 
                   L 395,490 
                   L 370,510
                   L 120,510 
                   L 120,380 
                   L 70,380 
                   L 70,180 
                   L 150,180 
                   L 170,120 Z" 
                className="fill-desert stroke-ochre/30 transition-all duration-500 hover:fill-desert-dark"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              
              {/* Interactive Markers */}
              {REGIONS.map((region) => {
                const isActive = activeRegion.id === region.id;
                return (
                  <g 
                    key={region.id} 
                    transform={`translate(${region.cx}, ${region.cy})`}
                    className="cursor-pointer group"
                    onClick={() => setActiveRegion(region)}
                  >
                    {/* Active Ripple */}
                    {isActive && (
                      <>
                        <circle r="24" className="fill-alert/20 animate-ping" />
                        <circle r="16" className="fill-alert/40" />
                      </>
                    )}
                    
                    {/* Marker */}
                    <circle 
                      r={isActive ? "8" : "6"} 
                      className={`transition-all duration-300 ${
                        isActive ? 'fill-alert stroke-white' : 'fill-ochre-dark stroke-white group-hover:fill-alert'
                      }`}
                      strokeWidth="2"
                    />
                    
                    {/* Label */}
                    <text 
                      x={isActive ? "15" : "12"} 
                      y="4" 
                      className={`text-sm md:text-base font-bold transition-all duration-300 ${
                        isActive ? 'fill-ink' : 'fill-earth-light group-hover:fill-ochre-dark'
                      }`}
                    >
                      {region.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Details Panel */}
          <div className="w-full lg:w-[500px] flex-shrink-0">
            <div className="bg-gradient-to-b from-white to-desert/50 rounded-3xl p-8 md:p-10 shadow-2xl border border-ochre/10 relative overflow-hidden">
              {/* Decorative top line */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-ochre to-alert"></div>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-ochre/10 flex items-center justify-center flex-shrink-0 text-ochre-dark">
                  {activeRegion.icon}
                </div>
                <div>
                  <p className="text-sm font-bold text-ochre tracking-widest uppercase">Selected Region</p>
                  <h3 className="text-2xl md:text-3xl font-display font-bold text-ink">{activeRegion.name}</h3>
                </div>
              </div>

              <div className="mb-6 p-4 bg-white rounded-xl border border-earth/10 shadow-sm flex items-start gap-3">
                <AlertTriangle className="text-alert shrink-0 mt-0.5" size={20} />
                <div>
                  <p className="text-sm text-earth-light font-bold uppercase tracking-wider mb-1">Key Issue</p>
                  <p className="text-lg font-bold text-ink">{activeRegion.stat}</p>
                </div>
              </div>

              <p className="text-earth text-lg leading-relaxed">
                {activeRegion.description}
              </p>
              
              <div className="mt-8 pt-6 border-t border-earth/10">
                <a href="#petition" className="inline-flex items-center gap-2 text-ochre-dark font-bold hover:text-alert transition-colors group">
                  Take action for {activeRegion.name.split(' ')[0]} 
                  <ChevronRight className="group-hover:translate-x-1 transition-transform" size={20} />
                </a>
              </div>
            </div>
            
            <p className="text-center text-earth-light text-sm mt-6 flex items-center justify-center gap-2">
              <Info size={16} /> Select a location on the map to view regional challenges.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
