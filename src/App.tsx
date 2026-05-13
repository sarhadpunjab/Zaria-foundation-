/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Heart, 
  Users, 
  TrendingUp, 
  Globe, 
  ExternalLink,
  Instagram,
  Facebook,
  Twitter,
  ChevronRight
} from "lucide-react";

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur-md border-b border-primary-pink/10 px-[8%] py-4 flex justify-between items-center">
    <div className="font-display text-xl font-bold tracking-wider">
      ZARIA <span className="text-primary-pink">FOUNDATION</span>
    </div>
    <ul className="hidden md:flex items-center gap-8 list-none">
      {['Mission', 'Impact', 'Transparency', 'Contact'].map((item) => (
        <li key={item}>
          <a 
            href={`#${item.toLowerCase()}`} 
            className="text-sm font-medium text-dark hover:text-primary-pink transition-colors no-underline"
          >
            {item}
          </a>
        </li>
      ))}
    </ul>
    <motion.a
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      href="#donate"
      className="bg-primary-pink text-white px-6 py-2.5 rounded-full font-bold text-sm shadow-lg shadow-primary-pink/20 hover:bg-primary-pink/90 transition-all no-underline"
    >
      Donate Now
    </motion.a>
  </nav>
);

const Hero = () => (
  <header className="relative h-[90vh] flex items-center justify-center text-center px-5 overflow-hidden">
    <div 
      className="absolute inset-0 z-0 bg-cover bg-center"
      style={{ 
        backgroundImage: "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070')" 
      }}
    />
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="relative z-10 max-w-4xl text-white"
    >
      <h1 className="font-display text-4xl md:text-7xl mb-6 leading-tight">
        Direct Aid. <span className="text-gold">Total Trust.</span>
      </h1>
      <p className="text-lg md:text-xl mb-10 text-white/90 max-w-2xl mx-auto font-light">
        We deliver your contributions directly to verified families in Pakistan, 
        ensuring 100% of your support reaches those who need it most.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <motion.button
          whileHover={{ scale: 1.05 }}
          className="bg-primary-pink text-white px-8 py-4 rounded-lg font-bold text-lg shadow-xl shadow-black/20 font-sans"
        >
          Support a Case
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-dark transition-colors font-sans"
        >
          Our Transparency
        </motion.button>
      </div>
    </motion.div>
  </header>
);

const Tracker = () => (
  <section id="transparency" className="py-20 px-[8%] bg-soft-pink text-center">
    <div className="max-w-4xl mx-auto">
      <h2 className="font-display text-2xl md:text-3xl mb-8 text-primary-pink">Ramadan Food Appeal 2026</h2>
      
      <div className="bg-gray-200 h-6 rounded-full w-full mb-8 overflow-hidden shadow-inner flex">
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: "75%" }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="bg-linear-to-r from-primary-pink to-gold h-full flex items-center justify-center text-[10px] font-bold text-white tracking-widest"
        >
          75% RAISED
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
        {[
          { label: "Raised", value: "PKR 750k", icon: TrendingUp },
          { label: "Goal", value: "PKR 1M", icon: Globe },
          { label: "Donors", value: "142", icon: Users }
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col items-center bg-white/50 p-6 rounded-2xl border border-primary-pink/5"
          >
            <div className="bg-primary-pink/10 h-12 w-12 rounded-full flex items-center justify-center mb-4 text-primary-pink">
              <stat.icon size={24} />
            </div>
            <p className="text-gray-600 text-sm font-medium uppercase tracking-wider mb-1">{stat.label}</p>
            <h3 className="text-3xl font-bold text-primary-pink tracking-tight">{stat.value}</h3>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const ImpactGrid = () => {
  const stories = [
    {
      tag: "Education",
      title: "Sponsoring Class 10 Exams",
      description: "Providing books and fees for underprivileged students preparing for their final board exams.",
      image: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&q=80&w=1031",
      category: "Critical"
    },
    {
      tag: "Healthcare",
      title: "Emergency Medical Support",
      description: "Direct funding for life-saving surgeries and essential medicine for widowed mothers.",
      image: "https://images.unsplash.com/photo-1489980557514-251d61e3aeb6?auto=format&fit=crop&q=80&w=1170",
      category: "Urgent"
    },
    {
      tag: "Community",
      title: "Clean Water Initiative",
      description: "Installing hand pumps in remote Sindh villages where access to water is a daily struggle.",
      image: "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?auto=format&fit=crop&q=80&w=1000",
      category: "Sustainable"
    }
  ];

  return (
    <section id="impact" className="py-24 px-[8%] bg-white">
      <div className="text-center mb-16">
        <h2 className="font-display text-3xl md:text-4xl mb-4">Our Real Impact</h2>
        <div className="w-20 h-1.5 bg-primary-pink mx-auto rounded-full" />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {stories.map((story, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -10 }}
            className="group bg-white rounded-3xl overflow-hidden shadow-xl shadow-black/5 hover:shadow-2xl transition-all border border-gray-100"
          >
            <div className="h-60 overflow-hidden relative">
              <img 
                src={story.image} 
                alt={story.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold text-primary-pink uppercase tracking-widest border border-primary-pink/20">
                {story.category}
              </div>
            </div>
            <div className="p-8 font-sans">
              <p className="text-primary-pink font-bold text-xs uppercase tracking-[0.2em] mb-3">{story.tag}</p>
              <h3 className="text-xl font-bold mb-4 text-dark group-hover:text-primary-pink transition-colors line-clamp-1">{story.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6 font-light">
                {story.description}
              </p>
              <button className="flex items-center gap-2 text-dark font-bold text-sm group-hover:gap-4 transition-all">
                Read Story <ChevronRight size={16} className="text-primary-pink" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Footer = () => (
  <footer id="contact" className="bg-dark text-gray-400 py-16 px-[8%] font-sans">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
      <div className="col-span-1">
        <div className="font-display text-white text-xl font-bold tracking-wider mb-6">
          ZARIA <span className="text-primary-pink">FOUNDATION</span>
        </div>
        <p className="text-sm leading-relaxed max-w-xs mb-8 font-light">
          A non-profit organization dedicated to direct-to-recipient aid. 
          We believe technology can bridge the trust gap in global charity.
        </p>
        <div className="flex gap-4">
          <motion.a whileHover={{ y: -3 }} href="#" className="bg-white/5 p-3 rounded-full hover:bg-primary-pink transition-colors"><Instagram size={20} className="text-white"/></motion.a>
          <motion.a whileHover={{ y: -3 }} href="#" className="bg-white/5 p-3 rounded-full hover:bg-primary-pink transition-colors"><Facebook size={20} className="text-white"/></motion.a>
          <motion.a whileHover={{ y: -3 }} href="#" className="bg-white/5 p-3 rounded-full hover:bg-primary-pink transition-colors"><Twitter size={20} className="text-white"/></motion.a>
        </div>
      </div>
      
      <div className="md:ml-auto">
        <h4 className="text-white font-display uppercase tracking-widest text-[10px] mb-6">Quick Links</h4>
        <ul className="list-none space-y-4 text-sm font-medium">
          {['About Us', 'Success Stories', 'Donor Reporting', 'Join Volunteer Teams'].map((link) => (
            <li key={link}><a href="#" className="hover:text-primary-pink transition-colors no-underline">{link}</a></li>
          ))}
        </ul>
      </div>

      <div className="md:ml-auto">
        <h4 className="text-white font-display uppercase tracking-widest text-[10px] mb-6">Support Center</h4>
        <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
          <p className="text-[10px] mb-2 uppercase tracking-wide">Email Support</p>
          <p className="text-white font-bold mb-4">help@zaria.org</p>
          <button className="w-full bg-white text-dark py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 hover:bg-primary-pink hover:text-white transition-all">
            Get in touch <ExternalLink size={14} />
          </button>
        </div>
      </div>
    </div>
    
    <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] font-medium text-center md:text-left gap-4">
      <p>&copy; 2026 Zaria Foundation. Registered Non-Profit NGO.</p>
      <div className="flex gap-6">
        <a href="#" className="hover:text-white">Privacy</a>
        <a href="#" className="hover:text-white">Terms</a>
        <a href="#" className="hover:text-white">Tax ID</a>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-dark selection:bg-primary-pink/20 selection:text-primary-pink overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Tracker />
        
        {/* Mission Section */}
        <section id="mission" className="py-24 px-[8%] grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="font-display text-3xl md:text-5xl mb-6">Cutting out the middleman, <span className="text-primary-pink underline decoration-gold/50 underline-offset-8">connecting hearts.</span></h2>
            <p className="text-gray-600 leading-loose mb-10 text-lg font-light">
              Most aid programs lose 40-60% of funding to administrative overhead and logistical delays. Zaria Foundation uses a local volunteer network to deliver cash and supplies directly to validated households.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <div className="h-10 w-10 shrink-0 bg-soft-pink rounded-lg flex items-center justify-center text-primary-pink"><Heart size={20}/></div>
                <div>
                  <h4 className="font-bold mb-1">Human Centric</h4>
                  <p className="text-sm text-gray-500 font-light">Every case is verified by local teams on the ground.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="h-10 w-10 shrink-0 bg-gold/10 rounded-lg flex items-center justify-center text-gold"><TrendingUp size={20}/></div>
                <div>
                  <h4 className="font-bold mb-1">Total Reporting</h4>
                  <p className="text-sm text-gray-500 font-light">Live spend trackers for every single donation.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2 bg-soft-pink p-8 rounded-[40px] relative">
            <motion.div 
              initial={{ rotate: -2 }}
              whileInView={{ rotate: 0 }}
              className="aspect-square bg-gray-200 rounded-[30px] overflow-hidden shadow-2xl relative z-10"
            >
              <img 
                src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=2070" 
                className="w-full h-full object-cover"
                alt="Community Focus"
              />
            </motion.div>
            <div className="absolute -bottom-6 -right-6 h-32 w-32 bg-gold/20 backdrop-blur-3xl rounded-full z-0" />
            <div className="absolute -top-6 -left-6 h-32 w-32 bg-primary-pink/10 backdrop-blur-3xl rounded-full z-0" />
          </div>
        </section>

        <ImpactGrid />
      </main>
      <Footer />
    </div>
  );
}
