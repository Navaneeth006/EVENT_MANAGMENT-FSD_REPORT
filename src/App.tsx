/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Search, 
  Calendar, 
  MapPin, 
  Users, 
  ArrowRight, 
  Filter, 
  Music, 
  Trophy, 
  BookOpen, 
  Coffee, 
  Menu, 
  X,
  Bell,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const CATEGORIES = [
  { name: 'Academic', icon: <BookOpen className="w-5 h-5" />, color: 'bg-blue-100 text-blue-700' },
  { name: 'Sports', icon: <Trophy className="w-5 h-5" />, color: 'bg-green-100 text-green-700' },
  { name: 'Cultural', icon: <Music className="w-5 h-5" />, color: 'bg-purple-100 text-purple-700' },
  { name: 'Social', icon: <Coffee className="w-5 h-5" />, color: 'bg-orange-100 text-orange-700' },
];

const EVENTS = [
  {
    id: 1,
    title: "AI & Future Tech Workshop",
    category: "Academic",
    date: "May 15, 2026",
    time: "10:00 AM",
    location: "Main Auditorium",
    attendees: 120,
    image: "https://picsum.photos/seed/tech/800/600",
  },
  {
    id: 2,
    title: "GCU Annual Cultural Fest",
    category: "Cultural",
    date: "June 02, 2026",
    time: "06:00 PM",
    location: "Open Air Theatre",
    attendees: 500,
    image: "https://picsum.photos/seed/dance/800/600",
  },
  {
    id: 3,
    title: "Inter-College Cricket Finals",
    category: "Sports",
    date: "May 20, 2026",
    time: "02:30 PM",
    location: "GCU Sports Complex",
    attendees: 250,
    image: "https://picsum.photos/seed/cricket/800/600",
  }
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-dark-bg font-sans text-neutral-50">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-dark-bg/80 backdrop-blur-md border-b border-zinc-800/50 py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 accent-gradient flex items-center justify-center rounded-lg shadow-glow">
              <span className="text-black font-bold text-xl italic font-display">G</span>
            </div>
            <span className="font-display font-bold text-2xl tracking-tight">
              Garden City <span className="text-brand-emerald">University</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-zinc-400">
            <a href="#" className="text-sm font-medium hover:text-white transition-colors">Discovery</a>
            <a href="#" className="text-sm font-medium hover:text-white transition-colors">Clubs</a>
            <a href="#" className="text-sm font-medium hover:text-white transition-colors">Registrations</a>
            <a href="#" className="text-sm font-medium hover:text-white transition-colors">Calendar</a>
            <button className="px-6 py-2.5 rounded-full bg-white text-black text-sm font-bold hover:accent-gradient hover:text-white transition-all shadow-glow">
              Student Portal
            </button>
          </div>

          <button 
            className="md:hidden p-2 text-white"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[60] bg-dark-bg p-6 md:hidden"
          >
            <div className="flex justify-between items-center mb-8 border-b border-zinc-800/50 pb-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 accent-gradient flex items-center justify-center rounded-lg shadow-glow">
                  <span className="text-black font-bold font-display">G</span>
                </div>
                <span className="font-display font-bold text-xl">GCU Events</span>
              </div>
              <button onClick={() => setMobileMenuOpen(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="flex flex-col gap-6 text-zinc-400">
              <a href="#" className="text-xl font-medium border-b border-zinc-800/50 pb-2 hover:text-white">Discovery</a>
              <a href="#" className="text-xl font-medium border-b border-zinc-800/50 pb-2 hover:text-white">Clubs</a>
              <a href="#" className="text-xl font-medium border-b border-zinc-800/50 pb-2 hover:text-white">Registrations</a>
              <button className="accent-gradient text-black w-full py-4 rounded-2xl text-lg font-bold shadow-glow mt-4">
                Student Portal
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section className="relative pt-40 pb-20 overflow-hidden">
          <div className="absolute top-[-100px] right-[-100px] w-[400px] h-[400px] bg-brand-emerald/10 rounded-full blur-[100px] -z-10 animate-pulse"></div>
          <div className="absolute bottom-[-100px] left-[-100px] w-[300px] h-[300px] bg-brand-emerald/5 rounded-full blur-[80px] -z-10"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <motion.div 
                className="lg:col-span-7"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-block px-3 py-1 rounded-full border border-brand-emerald/30 bg-brand-emerald/5 text-brand-emerald text-xs font-bold uppercase tracking-widest mb-6">
                  <Sparkles className="w-3.5 h-3.5 inline-block mr-1.5 -translate-y-0.5" />
                  University Life Reimagined
                </div>
                <h1 className="text-6xl md:text-8xl font-sans font-bold leading-[1.05] tracking-tight mb-8">
                  Your Campus, <br/> 
                  Your <span className="text-brand-emerald italic text-glow">Moment.</span>
                </h1>
                <p className="text-lg text-zinc-400 mb-10 max-w-lg leading-relaxed">
                  Explore, register, and attend the most exciting events at Garden City University. From tech hackathons to cultural festivals—everything is just a click away.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <button className="w-full sm:w-auto px-10 py-5 rounded-2xl accent-gradient text-black font-bold text-lg shadow-glow hover:scale-105 transition-all">
                    Browse All Events
                  </button>
                  <div className="flex items-center gap-4 ml-2">
                    <div className="flex -space-x-3">
                      {[1,2,3,4].map(i => (
                        <img 
                          key={i}
                          src={`https://i.pravatar.cc/100?u=dark-${i}`} 
                          className="w-10 h-10 rounded-full border-2 border-dark-bg shadow-lg"
                          alt="User"
                          referrerPolicy="no-referrer"
                        />
                      ))}
                    </div>
                    <span className="text-zinc-500 text-sm font-medium">Join 2k+ students</span>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                className="lg:col-span-5 relative"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="glass p-8 rounded-[2.5rem] relative overflow-hidden group">
                  <div className="absolute inset-0 bg-brand-emerald/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-8">
                      <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500">Upcoming Special</h3>
                      <span className="text-brand-emerald text-xs font-medium cursor-pointer hover:underline underline-offset-4">Registration Open</span>
                    </div>
                    
                    <div className="flex flex-col gap-6">
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-brand-emerald mb-2">MARCH 24 • MAIN AUDITORIUM</span>
                        <h4 className="text-3xl font-display font-bold text-white mb-4">GCU Tech Convergence 2026</h4>
                        <p className="text-zinc-400 text-sm leading-relaxed mb-6">Join industry leaders for the biggest campus tech symposium. Networking sessions, keynote speakers, and internship fair.</p>
                      </div>
                      
                      <div className="flex items-center justify-between pt-6 border-t border-zinc-800/50">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-brand-emerald" />
                          <span className="text-zinc-500 text-xs font-semibold">500+ Registered</span>
                        </div>
                        <button className="text-sm font-bold text-white underline underline-offset-4 decoration-brand-emerald hover:text-brand-emerald transition-colors">
                          Reserve Ticket
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Status Indicator */}
                <div className="absolute -bottom-4 -right-4 glass px-6 py-3 rounded-2xl flex items-center gap-3 shadow-glow">
                  <div className="w-2 h-2 rounded-full bg-brand-emerald animate-pulse"></div>
                  <span className="text-xs font-bold text-white tracking-wider">LIVE UPDATES</span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-24 border-t border-zinc-800/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div>
                <h2 className="text-4xl md:text-5xl font-sans font-bold mb-4 tracking-tight">Discovery <span className="text-brand-emerald italic">Hub.</span></h2>
                <p className="text-zinc-500 text-lg">Find exactly what you're looking for across university domains.</p>
              </div>
              <button className="group flex items-center gap-2 text-brand-emerald font-bold text-sm tracking-widest uppercase">
                ALL DEPARTMENTS
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {CATEGORIES.map((cat, idx) => (
                <motion.div
                  key={cat.name}
                  whileHover={{ y: -8, borderColor: 'var(--color-brand-emerald)' }}
                  className="glass p-10 rounded-[2rem] hover:shadow-glow transition-all cursor-pointer group border-transparent"
                >
                  <div className={`accent-gradient w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transform group-hover:scale-110 transition-transform shadow-glow`}>
                    <div className="text-black">{cat.icon}</div>
                  </div>
                  <h3 className="font-bold text-2xl mb-2 text-white">{cat.name}</h3>
                  <p className="text-sm text-zinc-500 font-medium tracking-wide">20+ EXPLORATIONS</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Trending Events */}
        <section className="py-24 bg-zinc-900/30 border-y border-zinc-800/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-16">
              <h2 className="text-4xl font-sans font-bold tracking-tight">Upcoming <span className="text-brand-emerald">Highlights</span></h2>
              <div className="flex gap-4">
                <button className="p-3 rounded-xl glass hover:border-brand-emerald transition-colors">
                  <Filter className="w-5 h-5 text-zinc-400 hover:text-white" />
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              {EVENTS.map((event) => (
                <motion.div 
                  key={event.id}
                  whileHover={{ y: -12 }}
                  className="glass rounded-[2rem] overflow-hidden group hover:border-brand-emerald transition-all"
                >
                  <div className="relative h-72">
                    <img 
                      src={event.image} 
                      alt={event.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/90 via-transparent to-transparent"></div>
                    <div className="absolute top-6 left-6">
                      <span className="glass px-5 py-2 rounded-full text-xs font-bold text-white shadow-lg border-white/20">
                        {event.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-10">
                    <h3 className="text-3xl font-bold mb-6 text-white leading-tight">{event.title}</h3>
                    
                    <div className="space-y-4 mb-8">
                      <div className="flex items-center gap-3 text-zinc-400 text-sm font-medium">
                        <MapPin className="w-4 h-4 text-brand-emerald" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center gap-3 text-zinc-400 text-sm font-medium">
                        <Calendar className="w-4 h-4 text-brand-emerald" />
                        <span>{event.date} • {event.time}</span>
                      </div>
                    </div>

                    <button className="w-full accent-gradient text-black py-5 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-glow hover:scale-[1.02] active:scale-95 transition-all">
                      Confirm Attendance
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* System Stats (How it works alternative) */}
        <section className="py-28 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-24 items-center">
               <div className="relative">
                 <div className="absolute -top-20 -left-20 w-64 h-64 bg-brand-emerald/5 rounded-full blur-[80px]"></div>
                 <div className="grid grid-cols-2 gap-6 relative z-10">
                    <div className="glass p-10 rounded-[3rem] text-center">
                       <span className="text-5xl font-display font-bold text-brand-emerald block mb-2">4.9</span>
                       <span className="text-zinc-500 font-bold uppercase tracking-widest text-xs">Student Rating</span>
                    </div>
                    <div className="glass p-10 rounded-[3rem] text-center lg:translate-y-12">
                       <span className="text-5xl font-display font-bold text-white block mb-2">12k+</span>
                       <span className="text-zinc-500 font-bold uppercase tracking-widest text-xs">Total Check-ins</span>
                    </div>
                    <div className="glass p-10 rounded-[3rem] text-center">
                       <span className="text-5xl font-display font-bold text-white block mb-2">80+</span>
                       <span className="text-zinc-500 font-bold uppercase tracking-widest text-xs">Clubs & Societies</span>
                    </div>
                    <div className="glass p-10 rounded-[3rem] text-center lg:translate-y-12">
                       <span className="text-5xl font-display font-bold text-brand-emerald block mb-2">15</span>
                       <span className="text-zinc-500 font-bold uppercase tracking-widest text-xs">Daily Events</span>
                    </div>
                 </div>
               </div>
               
               <div className="relative">
                 <span className="inline-block px-3 py-1 rounded-full border border-brand-emerald/30 bg-brand-emerald/5 text-brand-emerald text-xs font-bold uppercase tracking-widest mb-6">Our Ecosystem</span>
                 <h2 className="text-4xl md:text-6xl font-sans font-bold mb-8 leading-tight tracking-tight">The Modern Campus <span className="text-brand-emerald italic">Portal.</span></h2>
                 <p className="text-zinc-400 text-lg leading-relaxed mb-10 max-w-xl">
                   We've redesigned the campus experience. No more manual registrations or missed opportunities. Get instant access to everything GCU has to offer.
                 </p>
                 <div className="space-y-8">
                   {[
                     { title: "One-Tap Entry", desc: "Digital passes generate automatically after registration." },
                     { title: "Smart Alerts", desc: "Get notified about venue changes or new featured workshops." }
                   ].map((item, idx) => (
                     <div key={idx} className="flex gap-6 items-start">
                       <div className="mt-1 w-10 h-10 rounded-xl glass flex items-center justify-center flex-shrink-0 border-brand-emerald/20">
                         <div className="w-2 h-2 rounded-full bg-brand-emerald shadow-glow"></div>
                       </div>
                       <div>
                         <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                         <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
                       </div>
                     </div>
                   ))}
                 </div>
               </div>
            </div>
          </div>
        </section>

        {/* Global CTA */}
        <section className="py-20 px-4 mb-20">
           <div className="max-w-6xl mx-auto glass rounded-[4rem] p-12 md:p-24 relative overflow-hidden text-center group transition-all duration-500 hover:border-brand-emerald/40">
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-emerald/5 rounded-full -mr-[250px] -mt-[250px] blur-[120px] group-hover:bg-brand-emerald/10 transition-all duration-1000"></div>
              
              <div className="relative z-10 max-w-3xl mx-auto">
                <h2 className="text-white text-4xl md:text-7xl font-sans font-bold mb-8 italic tracking-tighter leading-none">Stay in the <span className="text-brand-emerald italic text-glow">Loop.</span></h2>
                <p className="text-zinc-400 text-xl mb-12 font-medium">Join the mailing list for GCU's most exclusive event invites and updates.</p>
                
                <form className="flex flex-col md:flex-row gap-5 p-2 glass rounded-3xl group-focus-within:border-brand-emerald/50 transition-all">
                   <input 
                    type="email" 
                    placeholder="student.id@gardencity.edu" 
                    className="flex-1 bg-transparent px-8 py-5 text-white placeholder:text-zinc-600 outline-none font-medium text-lg"
                   />
                   <button className="accent-gradient text-black px-12 py-5 rounded-2xl font-bold text-lg shadow-glow hover:scale-[1.02] transition-all">
                     Join Newsletter
                   </button>
                </form>
              </div>
           </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-dark-bg border-t border-zinc-800/50 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-20 mb-24">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 accent-gradient flex items-center justify-center rounded-lg shadow-glow">
                  <span className="text-black font-bold font-display text-xl leading-none italic">G</span>
                </div>
                <span className="font-display font-bold text-2xl tracking-tight">GCU <span className="text-brand-emerald">Events</span></span>
              </div>
              <p className="text-zinc-500 text-lg leading-relaxed max-w-sm mb-10">
                The centralized digital heartbeat of Garden City University. Design-led event management for the modern student.
              </p>
              <div className="flex items-center gap-2 text-zinc-500">
                <div className="w-2 h-2 rounded-full bg-brand-emerald animate-pulse"></div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-emerald italic">System Online</span>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-8 uppercase text-xs tracking-[0.2em] text-zinc-500">Ecosystem</h4>
              <ul className="space-y-5 text-sm text-zinc-400 font-semibold">
                <li><a href="#" className="hover:text-brand-emerald transition-colors">Event Discovery</a></li>
                <li><a href="#" className="hover:text-brand-emerald transition-colors">Clubs Directory</a></li>
                <li><a href="#" className="hover:text-brand-emerald transition-colors">Organizers Lab</a></li>
                <li><a href="#" className="hover:text-brand-emerald transition-colors">Campus Map</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-8 uppercase text-xs tracking-[0.2em] text-zinc-500">Connect</h4>
              <ul className="space-y-5 text-sm text-zinc-400 font-semibold">
                <li><a href="#" className="hover:text-brand-emerald transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-brand-emerald transition-colors">Student Union</a></li>
                <li><a href="#" className="hover:text-brand-emerald transition-colors">Official Blog</a></li>
                <li><a href="#" className="hover:text-brand-emerald transition-colors">Terms of Life</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-10 border-t border-zinc-800/50 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-xs text-zinc-600 font-medium tracking-tight">© 2026 GARDEN CITY UNIVERSITY. POWERING CAMPUS COMMUNITIES.</p>
            <div className="flex gap-8 text-[10px] text-zinc-600 uppercase font-black tracking-widest">
               <span className="hover:text-zinc-300 cursor-pointer">PRIVACY</span>
               <span className="hover:text-zinc-300 cursor-pointer">SECURITY</span>
               <span className="hover:text-zinc-300 cursor-pointer">STATUS</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
