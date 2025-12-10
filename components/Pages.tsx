import React, { useState, useEffect } from 'react';
import { ViewState, Program, TeamMember } from '../types';
import { PROGRAMS, TEAM, TESTIMONIALS, DONATION_OPTIONS } from '../constants';
import { ArrowRight, CheckCircle, MapPin, Calendar, Clock, Download, Play, X, User, DollarSign, CreditCard, ChevronRight, Check, Phone, Mail, Send } from 'lucide-react';

// --- Helper Components ---
const SectionTitle = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div className="text-center mb-12">
    <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">{title}</h2>
    {subtitle && <p className="text-slate-600 max-w-2xl mx-auto">{subtitle}</p>}
    <div className="w-20 h-1.5 bg-primary-500 mx-auto mt-4 rounded-full"></div>
  </div>
);

const AnimatedCounter = ({ end, label }: { end: number, label: string }) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(start));
      }
    }, 16);
    
    return () => clearInterval(timer);
  }, [end]);

  return (
    <div className="text-center p-6 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
      <div className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">{count.toLocaleString()}{label.includes('Served') || label.includes('Educated') ? '+' : ''}</div>
      <div className="text-slate-600 font-medium uppercase tracking-wide text-sm">{label}</div>
    </div>
  );
};

// --- Page Components ---

export const Home: React.FC<{ onNavigate: (v: ViewState) => void }> = ({ onNavigate }) => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://picsum.photos/seed/ngohero/1920/1080" alt="Hero" className="w-full h-full object-cover brightness-50" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-white">
          <div className="max-w-3xl">
            <div className="inline-block bg-primary-600/90 px-4 py-1 rounded-full text-sm font-semibold mb-6">Established 2010 • Top Rated Non-Profit</div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">Together We <br/> Create Change</h1>
            <p className="text-xl md:text-2xl text-slate-100 mb-8 max-w-xl">
              Join a movement dedicated to providing education, hunger relief, and sustainable futures for communities in need.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={() => onNavigate('DONATE')} className="bg-secondary-500 hover:bg-secondary-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-transform hover:scale-105 shadow-lg flex items-center justify-center gap-2">
                Donate Now <ArrowRight size={20} />
              </button>
              <button onClick={() => onNavigate('VOLUNTEER')} className="bg-white hover:bg-slate-100 text-slate-900 px-8 py-4 rounded-full font-bold text-lg transition-colors flex items-center justify-center gap-2">
                Become a Volunteer
              </button>
            </div>
            <div className="mt-8 flex items-center gap-4 text-sm opacity-80">
              <div className="flex items-center gap-1"><CheckCircle size={16} className="text-primary-400" /> Tax Deductible</div>
              <div className="flex items-center gap-1"><CheckCircle size={16} className="text-primary-400" /> Verified Impact</div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Counters */}
      <section className="py-20 -mt-10 relative z-20 container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          <AnimatedCounter end={4500} label="Children Educated" />
          <AnimatedCounter end={1200000} label="Meals Served" />
          <AnimatedCounter end={350} label="Events Completed" />
          <AnimatedCounter end={850} label="Volunteers Engaged" />
        </div>
      </section>

      {/* Featured Programs */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <SectionTitle title="Our Core Programs" subtitle="We focus on three key pillars to build sustainable communities." />
          
          <div className="grid md:grid-cols-3 gap-8">
            {PROGRAMS.map(prog => (
              <div key={prog.id} className="group bg-slate-50 rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300">
                <div className="h-64 overflow-hidden">
                  <img src={prog.image} alt={prog.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-slate-800 mb-3">{prog.title}</h3>
                  <p className="text-slate-600 mb-6 line-clamp-3">{prog.description}</p>
                  <button onClick={() => onNavigate('PROGRAMS')} className="text-primary-600 font-bold flex items-center gap-2 group-hover:translate-x-2 transition-transform">
                    Learn More <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-primary-50">
        <div className="container mx-auto px-4">
          <SectionTitle title="Voices of Change" />
          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map(t => (
              <div key={t.id} className="bg-white p-8 rounded-3xl shadow-sm relative">
                <div className="text-6xl text-primary-200 absolute top-4 right-6 font-serif">"</div>
                <p className="text-slate-700 italic mb-6 relative z-10">{t.text}</p>
                <div className="flex items-center gap-4">
                  <img src={t.image} alt={t.author} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <div className="font-bold text-slate-900">{t.author}</div>
                    <div className="text-xs text-primary-600 font-semibold uppercase">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export const About: React.FC = () => (
  <div className="animate-fade-in pb-20">
    {/* Header */}
    <div className="bg-slate-900 text-white py-20">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Story & Mission</h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto">Building a legacy of hope, one community at a time.</p>
      </div>
    </div>

    {/* Mission/Vision */}
    <div className="container mx-auto px-4 py-16">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
           <img src="https://picsum.photos/seed/aboutus/800/600" className="rounded-3xl shadow-xl w-full" alt="About Us" />
        </div>
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-2xl font-bold text-primary-600 mb-3">Our Mission</h3>
            <p className="text-slate-600">To empower vulnerable communities through sustainable development programs in education, healthcare, and environmental conservation.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-2xl font-bold text-secondary-500 mb-3">Our Vision</h3>
            <p className="text-slate-600">A world where every individual has the opportunity to thrive, regardless of their background or circumstances.</p>
          </div>
        </div>
      </div>
    </div>

    {/* Team */}
    <div className="bg-warm-100 py-16">
      <div className="container mx-auto px-4">
        <SectionTitle title="Meet The Team" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {TEAM.map(member => (
            <div key={member.id} className="text-center group">
              <div className="mb-4 overflow-hidden rounded-full w-40 h-40 mx-auto border-4 border-white shadow-md">
                <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h4 className="text-lg font-bold text-slate-800">{member.name}</h4>
              <p className="text-primary-600 text-sm">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export const Programs: React.FC = () => {
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);

  return (
    <div className="animate-fade-in pb-20">
       <div className="bg-primary-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Programs</h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">Tangible solutions for complex challenges.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          {PROGRAMS.map(prog => (
            <div key={prog.id} className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 flex flex-col h-full">
              <img src={prog.image} alt={prog.title} className="h-64 w-full object-cover" />
              <div className="p-8 flex-grow flex flex-col">
                <h3 className="text-2xl font-bold text-slate-800 mb-3">{prog.title}</h3>
                <p className="text-slate-600 mb-6 flex-grow">{prog.description}</p>
                
                <div className="flex gap-4 mb-6 border-t border-b py-4 border-slate-100">
                  {prog.stats.map((stat, i) => (
                    <div key={i} className="flex-1 text-center">
                      <div className="font-bold text-slate-800 text-lg">{stat.value}</div>
                      <div className="text-xs text-slate-500 uppercase tracking-wider">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={() => setSelectedProgram(prog)}
                  className="w-full py-3 border-2 border-primary-600 text-primary-600 font-bold rounded-xl hover:bg-primary-600 hover:text-white transition-colors"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Program Modal */}
      {selectedProgram && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-fade-in-up">
            <div className="relative h-64 md:h-80">
              <img src={selectedProgram.image} alt={selectedProgram.title} className="w-full h-full object-cover" />
              <button onClick={() => setSelectedProgram(null)} className="absolute top-4 right-4 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full backdrop-blur-md transition-colors">
                <X size={24} />
              </button>
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-8">
                 <h2 className="text-3xl md:text-4xl font-bold text-white">{selectedProgram.title}</h2>
              </div>
            </div>
            <div className="p-8 md:p-12">
              <div className="prose prose-lg text-slate-600 mb-8">
                <p className="text-lg leading-relaxed">{selectedProgram.fullDescription}</p>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
              </div>
              <div className="flex flex-wrap gap-4">
                <button className="bg-secondary-500 hover:bg-secondary-600 text-white px-8 py-3 rounded-xl font-bold transition-colors">
                  Donate to this Program
                </button>
                <button className="border-2 border-slate-200 hover:border-slate-800 text-slate-800 px-8 py-3 rounded-xl font-bold transition-colors">
                  Volunteer Here
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const Volunteer: React.FC = () => (
  <div className="animate-fade-in pb-20">
    <div className="bg-warm-100 py-20 text-center px-4">
      <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">"Be the change you wish to see in the world."</h1>
      <p className="text-slate-600 text-lg">- Mahatma Gandhi</p>
    </div>

    <div className="container mx-auto px-4 py-16 grid md:grid-cols-2 gap-16">
      <div>
        <h2 className="text-3xl font-bold mb-6">Join Our Community</h2>
        <p className="text-slate-600 mb-8">We are always looking for passionate individuals to help us in our mission. Whether you have specific skills or just a pair of helping hands, you are welcome here.</p>
        
        <div className="space-y-6 mb-8">
          <div className="flex gap-4 items-start">
            <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center shrink-0 text-primary-600"><User size={24} /></div>
            <div>
              <h4 className="font-bold text-lg">Teach & Mentor</h4>
              <p className="text-sm text-slate-600">Help children with their homework or teach a new skill.</p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <div className="w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center shrink-0 text-secondary-600"><Clock size={24} /></div>
            <div>
              <h4 className="font-bold text-lg">Event Support</h4>
              <p className="text-sm text-slate-600">Assist in organizing fundraising events and community drives.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
           <img src="https://picsum.photos/seed/v1/400/300" className="rounded-2xl" alt="Volunteer 1" />
           <img src="https://picsum.photos/seed/v2/400/300" className="rounded-2xl" alt="Volunteer 2" />
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100">
        <h3 className="text-2xl font-bold mb-6">Volunteer Registration</h3>
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
              <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
              <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
            <input type="tel" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Skills / Interests</label>
            <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 outline-none">
              <option>Teaching</option>
              <option>Medical</option>
              <option>Logistics</option>
              <option>Social Media</option>
              <option>General Help</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Availability</label>
            <input type="text" placeholder="e.g. Weekends" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 outline-none" />
          </div>
          <button type="button" className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 rounded-xl transition-colors mt-4">
            Submit Application
          </button>
        </form>
      </div>
    </div>
  </div>
);

export const Donate: React.FC = () => {
  const [frequency, setFrequency] = useState<'ONCE' | 'MONTHLY'>('ONCE');
  const [amount, setAmount] = useState(50);

  return (
    <div className="animate-fade-in pb-20">
      <div className="bg-slate-900 text-white py-16 text-center">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">Make a Difference Today</h1>
        <p className="text-slate-400">Your contribution directly changes lives.</p>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto grid md:grid-cols-5 gap-8">
          
          {/* Donation Form */}
          <div className="md:col-span-3 bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
            <div className="p-8">
              <div className="flex bg-slate-100 p-1 rounded-xl mb-8">
                <button 
                  onClick={() => setFrequency('ONCE')}
                  className={`flex-1 py-3 rounded-lg font-bold text-sm transition-all ${frequency === 'ONCE' ? 'bg-white shadow text-primary-600' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  One Time
                </button>
                <button 
                  onClick={() => setFrequency('MONTHLY')}
                  className={`flex-1 py-3 rounded-lg font-bold text-sm transition-all ${frequency === 'MONTHLY' ? 'bg-white shadow text-primary-600' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  Monthly
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                {DONATION_OPTIONS.map((opt) => (
                  <button
                    key={opt.amount}
                    onClick={() => setAmount(opt.amount)}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${amount === opt.amount ? 'border-primary-600 bg-primary-50' : 'border-slate-100 hover:border-slate-300'}`}
                  >
                    <div className="text-xl font-bold text-slate-800">${opt.amount}</div>
                    <div className="text-xs text-slate-500 mt-1">{opt.impact}</div>
                  </button>
                ))}
              </div>

              <div className="mb-8">
                <label className="block text-sm font-medium text-slate-700 mb-2">Custom Amount</label>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input 
                    type="number" 
                    value={amount} 
                    onChange={(e) => setAmount(Number(e.target.value))}
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl font-bold text-lg focus:ring-2 focus:ring-primary-500 outline-none"
                  />
                </div>
              </div>

              <button className="w-full bg-secondary-500 hover:bg-secondary-600 text-white font-bold py-4 rounded-xl text-lg shadow-lg mb-6 transition-colors">
                Donate ${amount} {frequency === 'MONTHLY' ? '/ month' : ''}
              </button>

              <div className="flex items-center justify-center gap-4 opacity-50 grayscale hover:grayscale-0 transition-all">
                {/* Mock Payment Icons */}
                <div className="font-bold text-slate-800 text-xl italic">VISA</div>
                <div className="font-bold text-blue-600 text-xl italic">PayPal</div>
                <div className="font-bold text-orange-600 text-xl italic">MasterCard</div>
              </div>
            </div>
          </div>

          {/* Info Sidebar */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-primary-50 p-6 rounded-3xl">
              <h3 className="font-bold text-primary-800 mb-2 flex items-center gap-2"><CheckCircle size={20} /> Trust & Transparency</h3>
              <p className="text-sm text-primary-700 mb-4">We are a registered 501(c)(3) non-profit. All donations are tax-deductible.</p>
              <ul className="space-y-2 text-sm text-primary-700">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-primary-500 rounded-full"></div> 92% goes to programs</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-primary-500 rounded-full"></div> Secure SSL Payment</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-primary-500 rounded-full"></div> Instant Email Receipt</li>
              </ul>
            </div>
            
            <div className="bg-white p-6 rounded-3xl border border-slate-100 text-center">
               <div className="w-32 h-32 bg-slate-100 mx-auto rounded-lg mb-4 flex items-center justify-center">
                 <div className="text-slate-400 text-xs">QR Code</div>
               </div>
               <p className="text-sm font-bold text-slate-600">Scan to Pay via UPI/App</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = Array.from({ length: 9 }).map((_, i) => `https://picsum.photos/seed/gal${i}/800/800`);

  return (
    <div className="animate-fade-in pb-20">
      <div className="container mx-auto px-4 py-16">
        <SectionTitle title="Our Impact in Pictures" subtitle="Moments of hope, joy, and transformation captured in the field." />
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {images.map((src, idx) => (
             <div 
               key={idx} 
               onClick={() => setSelectedImage(src)}
               className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer bg-slate-100"
             >
               <img src={src} alt="Gallery" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
               <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                 <div className="opacity-0 group-hover:opacity-100 text-white transform scale-50 group-hover:scale-100 transition-all duration-300">
                   <div className="bg-white/20 backdrop-blur-md p-3 rounded-full">
                     <Download size={24} />
                   </div>
                 </div>
               </div>
             </div>
          ))}
        </div>

        {/* Video Section */}
        <div className="mt-20">
           <h3 className="text-2xl font-bold mb-8 text-center">Featured Stories</h3>
           <div className="grid md:grid-cols-2 gap-8">
             <div className="aspect-video bg-slate-900 rounded-2xl flex items-center justify-center relative group cursor-pointer overflow-hidden">
                <img src="https://picsum.photos/seed/vid1/800/450" className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" />
                <Play fill="white" size={48} className="text-white absolute z-10" />
             </div>
             <div className="aspect-video bg-slate-900 rounded-2xl flex items-center justify-center relative group cursor-pointer overflow-hidden">
                <img src="https://picsum.photos/seed/vid2/800/450" className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" />
                <Play fill="white" size={48} className="text-white absolute z-10" />
             </div>
           </div>
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
          <button className="absolute top-8 right-8 text-white hover:text-primary-500 transition-colors">
            <X size={32} />
          </button>
          <img src={selectedImage} className="max-w-full max-h-[85vh] rounded-lg shadow-2xl animate-fade-in-up" />
        </div>
      )}
    </div>
  );
};

export const Contact: React.FC = () => (
  <div className="animate-fade-in pb-20">
    <div className="container mx-auto px-4 py-16">
      <SectionTitle title="Get In Touch" subtitle="We'd love to hear from you. Questions, partnership ideas, or just to say hello." />

      <div className="grid md:grid-cols-2 gap-12 bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-slate-100">
        <form className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Name</label>
              <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 outline-none transition-shadow" placeholder="John Doe" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
              <input type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 outline-none transition-shadow" placeholder="john@example.com" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Subject</label>
            <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 outline-none transition-shadow">
              <option>General Inquiry</option>
              <option>Volunteering</option>
              <option>Corporate Partnership</option>
              <option>Media/Press</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Message</label>
            <textarea rows={5} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 outline-none transition-shadow" placeholder="How can we help?"></textarea>
          </div>
          <button type="button" className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 px-8 rounded-xl transition-colors flex items-center gap-2">
            Send Message <Send size={18} />
          </button>
        </form>

        <div className="space-y-8">
           <div className="rounded-2xl overflow-hidden h-64 bg-slate-200 relative">
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290355!2d-74.00369368400567!3d40.71312937933185!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a23e28c1191%3A0x49f75d3281df052a!2s150%20Park%20Row%2C%20New%20York%2C%20NY%2010007!5e0!3m2!1sen!2sus!4v1644262070010!5m2!1sen!2sus" 
               width="100%" 
               height="100%" 
               style={{border:0}} 
               allowFullScreen 
               loading="lazy"
               title="map"
             ></iframe>
           </div>
           
           <div className="space-y-6">
             <div className="flex items-start gap-4">
               <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 shrink-0">
                 <MapPin size={20} />
               </div>
               <div>
                 <h4 className="font-bold text-slate-800">Visit Us</h4>
                 <p className="text-slate-600">123 Hope Street, Humanitarian Hub<br/>New York, NY 10012</p>
               </div>
             </div>
             <div className="flex items-start gap-4">
               <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 shrink-0">
                 <Phone size={20} />
               </div>
               <div>
                 <h4 className="font-bold text-slate-800">Call Us</h4>
                 <p className="text-slate-600">+1 (555) 123-4567<br/>Mon-Fri, 9am - 5pm EST</p>
               </div>
             </div>
             <div className="flex items-start gap-4">
               <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 shrink-0">
                 <Mail size={20} />
               </div>
               <div>
                 <h4 className="font-bold text-slate-800">Email Us</h4>
                 <p className="text-slate-600">contact@hopehorizon.org</p>
               </div>
             </div>
           </div>
        </div>
      </div>
    </div>
  </div>
);
