import React from 'react';
import { Link } from 'react-router-dom';
import { PublicLayout } from '../components/Layout';
import { CATEGORIES } from '../constants';
import { Icon } from '../components/Icons';

export const Home: React.FC = () => {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="relative overflow-hidden py-20 lg:py-32 text-center">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/1920/1080')] bg-cover bg-center opacity-5"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-dark-bg via-dark-bg/90 to-dark-bg"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="inline-block mb-4 px-4 py-1 rounded-full border border-brand-500/30 bg-brand-500/10 text-brand-300 text-sm font-semibold tracking-wide uppercase">
            #1 Automated SMM Panel
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6">
            Skyrocket Your <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-purple-500">Social Fame</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-400 mb-10">
            Flash Fame provides the cheapest and fastest SMM services. 
            Instant delivery for Instagram, TikTok, YouTube, and more. 
            Join 50,000+ satisfied customers today.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/register" className="px-8 py-4 rounded-lg bg-brand-600 text-white font-bold text-lg hover:bg-brand-500 transition-all shadow-[0_0_20px_-5px_rgba(14,165,233,0.5)] hover:shadow-[0_0_30px_-5px_rgba(14,165,233,0.6)]">
              Get Started Now
            </Link>
            <Link to="/services" className="px-8 py-4 rounded-lg bg-dark-card border border-dark-border text-gray-300 font-bold text-lg hover:bg-gray-800 transition-all">
              View Services
            </Link>
          </div>
        </div>
      </section>

      {/* Features / Categories Grid */}
      <section className="py-16 bg-dark-bg">
        <div className="container mx-auto px-4">
           <div className="text-center mb-12">
             <h2 className="text-3xl font-bold text-white">Choose Your Platform</h2>
             <p className="text-gray-400 mt-2">Select a network to view available services</p>
           </div>

           <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {CATEGORIES.map((cat) => (
                <Link key={cat.id} to="/services" className="group relative block overflow-hidden rounded-xl bg-dark-card border border-dark-border hover:border-gray-600 transition-all duration-300 hover:-translate-y-1">
                   <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                   <div className="p-6 flex flex-col items-center justify-center h-40">
                      <div className={`mb-4 p-3 rounded-full bg-dark-bg border border-dark-border group-hover:border-white/20 transition-colors`}>
                        <Icon name={cat.icon} size={32} className="text-white" />
                      </div>
                      <h3 className="text-lg font-bold text-white group-hover:text-brand-300 transition-colors">{cat.name}</h3>
                      <span className="text-xs text-gray-500 mt-1 group-hover:text-gray-400">View Packages &rarr;</span>
                   </div>
                </Link>
              ))}
           </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-dark-border bg-dark-card/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="text-4xl font-bold text-brand-400 mb-2">5M+</div>
              <div className="text-gray-400">Orders Completed</div>
            </div>
             <div className="p-6 border-l-0 md:border-l border-dark-border">
              <div className="text-4xl font-bold text-brand-400 mb-2">0.1s</div>
              <div className="text-gray-400">Instant Start Time</div>
            </div>
             <div className="p-6 border-l-0 md:border-l border-dark-border">
              <div className="text-4xl font-bold text-brand-400 mb-2">24/7</div>
              <div className="text-gray-400">Customer Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial (Mock) */}
      <section className="py-20">
         <div className="container mx-auto px-4 text-center max-w-3xl">
            <Icon name="quote" className="w-12 h-12 mx-auto text-brand-800 mb-6" />
            <p className="text-2xl text-gray-200 font-light italic leading-relaxed mb-8">
              "Flash Fame changed the game for my agency. We resell these services to local businesses and the speed/quality is unmatched. The dashboard is super easy to use."
            </p>
            <div className="flex items-center justify-center space-x-4">
               <div className="w-12 h-12 bg-gray-700 rounded-full overflow-hidden">
                  <img src="https://picsum.photos/200" alt="Avatar" className="w-full h-full object-cover"/>
               </div>
               <div className="text-left">
                  <div className="text-white font-bold">Alex D.</div>
                  <div className="text-brand-500 text-sm">Marketing Agency Owner</div>
               </div>
            </div>
         </div>
      </section>
    </PublicLayout>
  );
};
