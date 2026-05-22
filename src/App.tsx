import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu as MenuIcon, 
  X, 
  Calendar, 
  Users, 
  Clock, 
  ChevronRight, 
  Award, 
  MapPin, 
  Phone, 
  Instagram, 
  Facebook, 
  Globe,
  Star,
  Quote,
  Sparkles,
  Waves,
  Gem,
  Soup,
  Leaf,
  Github
} from 'lucide-react';


import imgChristmasDinner from './images/delicious-christmas-dinner-food.jpg';
import imgGrilledPrawn from './images/grilled-big-prawn-shrimp-with-sauce.jpg';
import imgNigiriWasabi from './images/nigiri-wasabi-ginger-side-view.jpg';
import imgPrawnsPlates from './images/prawns-placed-small-plates.jpg';
import imgShrimpsVeg from './images/shrimps-vegetables-sauce-with-herbs.jpg';
import imgSushiSet from './images/sushi-set-table.jpg';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Philosophy', href: '#philosophy' },
    { name: 'Menu', href: '#menu' },
    { name: 'Chef', href: '#chef' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reserve', href: '#reserve', primary: true },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${isScrolled ? 'bg-brand-black/90 backdrop-blur-md py-4 border-brand-gold/10' : 'bg-transparent py-8 border-brand-gold/5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-8 h-8 border border-brand-gold/30 rotate-45 flex items-center justify-center transition-all group-hover:border-brand-gold duration-500">
            <span className="text-brand-gold text-[10px] -rotate-45 font-bold">K</span>
          </div>
          <span className="text-2xl font-serif tracking-[0.2em] text-brand-ivory uppercase">Kaiyō</span>
        </div>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-[10px] uppercase tracking-[0.4em] transition-all duration-300 font-medium ${
                link.primary 
                  ? 'border border-brand-gold/40 text-brand-gold px-6 py-2 hover:bg-brand-gold/10' 
                  : 'text-brand-ivory/80 hover:text-brand-gold'
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        <button 
          className="md:hidden text-brand-ivory"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-0 left-0 w-full h-screen bg-brand-black flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-2xl font-serif text-brand-ivory hover:text-brand-gold"
              >
                {link.name}
              </a>
            ))}
            <button 
              className="absolute top-8 right-6 text-brand-ivory"
              onClick={() => setIsMenuOpen(false)}
            >
              <X size={32} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen min-h-[700px] overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-brand-black/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1583623025817-d180a2221d0a?auto=format&fit=crop&w=1600&q=80"
          alt="Luxury Sushi Craftsmanship"
          className="w-full h-full object-cover scale-105 animate-[zoom-out_20s_infinite_alternate]"
        />
      </div>

      <div className="relative z-20 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="w-12 h-[1px] bg-brand-gold/50" />
            <div className="flex gap-1">
              {[1, 2, 3].map((s) => (
                <Star key={s} size={14} className="text-brand-gold fill-brand-gold" />
              ))}
            </div>
            <span className="w-12 h-[1px] bg-brand-gold/50" />
          </div>
          <h1 className="text-5xl md:text-8xl lg:text-9xl font-serif text-brand-ivory mb-8 tracking-tighter leading-none">
            The Art of <br />
            <span className="italic font-normal">Ocean Spirit</span>
          </h1>
          <p className="text-brand-ivory text-sm md:text-base tracking-[0.4em] uppercase max-w-2xl mx-auto leading-relaxed">
            Authentic Sea Cuisine • Tokyo District
          </p>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="mt-16 flex flex-col items-center gap-4"
          >
            <div className="w-[1px] h-20 bg-gradient-to-b from-brand-gold to-transparent" />
            <span className="text-[10px] tracking-[0.5em] uppercase text-brand-gold">Scroll</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const Philosophy = () => {
  return (
    <section id="philosophy" className="py-24 bg-brand-ivory paper-texture relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-32">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1200&q=80"
                alt="Zen Garden Interior"
                className="w-full h-full object-cover grayscale-[20%] hover:scale-105 transition-transform duration-1000"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 hidden xl:block w-64 aspect-square border border-brand-gold p-2">
              <img 
                src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80"
                alt="Atmospheric Food"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <span className="text-brand-gold font-jp text-4xl mb-6 block opacity-20">誠実</span>
            <h2 className="text-4xl md:text-5xl font-serif text-brand-charcoal mb-8 leading-tight">
              A Symphony of <br />
              <span className="italic">Silence & Precision</span>
            </h2>
            <div className="w-20 h-1 bg-brand-gold mb-8" />
            <p className="text-brand-charcoal/90 leading-relaxed mb-8 text-lg">
              At Kaiyō, our philosophy is rooted in "Omotenashi"—the Japanese art of selfless hospitality. Every ingredient is sourced with extreme reverence for the ocean's seasonal bounty, ensuring that only the most exquisite cuts of bluefin tuna, sea urchin, and king crab grace your plate.
            </p>
            <p className="text-brand-charcoal/90 leading-relaxed mb-12">
              Our 3-Michelin star heritage is not just about recognition; it is a commitment to the pursuit of perfection. In our minimalist sanctuary, time slows down, allowing the subtle nuances of smoke, salt, and vinegar to tell a story of the deep sea.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-full border border-brand-gold/30 flex items-center justify-center text-[10px] text-brand-gold group-hover:bg-brand-gold/10 transition-colors">01</div>
                <div>
                    <span className="text-[10px] uppercase tracking-[0.3em] font-medium block">Tsukiji Selection</span>
                    <span className="text-xs text-brand-charcoal/70">Daily dawn auctions for global excellence.</span>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-full border border-brand-gold/30 flex items-center justify-center text-[10px] text-brand-gold group-hover:bg-brand-gold/10 transition-colors">02</div>
                <div>
                    <span className="text-[10px] uppercase tracking-[0.3em] font-medium block">Edo-mae Mastery</span>
                    <span className="text-xs text-brand-charcoal/70">Ancient techniques meets modern spirit.</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const SignatureDishes = () => {
  const dishes = [
    {
      title: "Hokkaido Uni",
      jp: "北海道のうに",
      description: "Creamy sea urchin harvested from cold northern waters, served on warm shari and finished with a drop of aged soy.",
      image: imgSushiSet,
      highlight: "Seasonal"
    },
    {
      title: "O-Toro Marble",
      jp: "大トロのマーブル",
      description: "The fattiest cut of bluefin tuna, sliced with surgical precision to melt instantly upon contact with the palate.",
      image: imgNigiriWasabi,
      highlight: "Signature"
    },
    {
      title: "King Crab Yuzu",
      jp: "タラバガニの柚子",
      description: "Charcoal-grilled king crab legs dressed in yuzu-infused foam and accompanied by sea-salt from the Seto Inland Sea.",
      image: imgGrilledPrawn,
      highlight: "Elite"
    }
  ];

  return (
    <section id="menu" className="py-24 bg-brand-charcoal text-brand-ivory overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-20">
          <div>
            <span className="text-brand-gold text-[10px] tracking-[0.5em] uppercase mb-4 block">Ocean's Bounty</span>
            <h2 className="text-4xl md:text-6xl font-serif leading-tight">Essential Creations</h2>
          </div>
          <div className="hidden md:block text-right">
            <span className="font-jp text-3xl text-brand-gold/60 block mb-2">海の幸</span>
            <p className="text-brand-ivory/80 max-w-xs text-sm">A curation of our most celebrated dishes, changing with the rising tides.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
          {dishes.map((dish, idx) => (
            <motion.div 
              key={dish.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              viewport={{ once: true }}
              className={`group cursor-pointer ${
                idx === 0 ? 'md:col-span-12 lg:col-span-7' : 
                idx === 1 ? 'md:col-span-6 lg:col-span-5' : 
                'md:col-span-6 lg:col-span-4 lg:col-start-5'
              }`}
            >
              <div className="relative aspect-[16/10] overflow-hidden mb-8 border border-white/5 p-1 group-hover:border-brand-gold/30 transition-colors duration-500">
                <img 
                  src={dish.image} 
                  alt={dish.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                   <div className="flex items-center gap-3 mb-3">
                    <span className="text-[11px] tracking-[0.3em] uppercase text-brand-gold bg-brand-gold/10 px-3 py-1.5 inline-block font-semibold">
                      {dish.highlight}
                    </span>
                    <span className="text-brand-ivory/70 font-jp text-xs">{dish.jp}</span>
                   </div>
                   <h3 className="text-3xl font-serif text-white">{dish.title}</h3>
                </div>
              </div>
              <div className="max-w-md">
                <p className="text-brand-ivory/90 text-sm leading-relaxed mb-4 group-hover:text-brand-ivory transition-colors">
                  {dish.description}
                </p>
                <div className="flex items-center gap-2 text-brand-gold group-hover:gap-4 transition-all duration-300">
                  <span className="text-[10px] tracking-[0.3em] uppercase">Seasonal Details</span>
                  <ChevronRight size={14} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TastingMenu = () => {
  const courses = [
    { 
      title: "Zensai", 
      desc: "Chef's selection of delicate seasonal appetizers.", 
      jp: "前菜",
      icon: Sparkles
    },
    { 
      title: "Otsukuri", 
      desc: "Prime cuts of premium Sashimi selected this morning.", 
      jp: "お造り",
      icon: Waves
    },
    { 
      title: "Nigiri Mastery", 
      desc: "The soul of Kaiyō. 8 signature sushi pieces.", 
      jp: "握り",
      icon: Gem
    },
    { 
      title: "Mushi-mono", 
      desc: "Slow-steamed abalone with its own liver sauce.", 
      jp: "蒸し物",
      icon: Soup
    },
    { 
      title: "Kanmi", 
      desc: "Delicate Japanese dessert inspired by the season.", 
      jp: "甘味",
      icon: Leaf
    },
  ];

  return (
    <section className="py-24 bg-brand-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(197,160,89,0.08),transparent_70%)]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <Award className="text-brand-gold mx-auto mb-4 animate-pulse" size={32} />
          <h2 className="text-4xl md:text-5xl font-serif text-brand-ivory mb-2 tracking-wide font-normal">
            Kaisō Tasting Experience
          </h2>
          <span className="text-brand-gold tracking-[0.35em] uppercase text-[10px] font-semibold block">
            A 14-Course Sensory Journey
          </span>
          {/* Elegant gold flourish line from inspo screenshot */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <span className="w-16 h-[1px] bg-gradient-to-r from-transparent to-brand-gold/40" />
            <svg className="w-24 h-6 text-brand-gold/60" viewBox="0 0 100 20" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M10,10 C30,20 40,0 50,10 C60,20 70,0 90,10 M25,10 C40,15 50,5 75,10" />
              <polygon points="50,7 53,10 50,13 47,10" className="fill-brand-gold text-brand-gold" />
            </svg>
            <span className="w-16 h-[1px] bg-gradient-to-l from-transparent to-brand-gold/40" />
          </div>
        </div>

        {/* Card Carousel (mobile) & Grid (desktop) from inspo */}
        <div className="flex overflow-x-auto snap-x snap-mandatory scrollbar-none gap-6 pb-8 -mx-6 px-6 lg:mx-0 lg:px-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:gap-5 xl:gap-6">
          {courses.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className="min-w-[280px] sm:min-w-[300px] lg:min-w-0 snap-center flex-1 flex flex-col justify-between items-center text-center p-8 bg-[#121214] border border-brand-gold/10 hover:border-brand-gold/40 transition-all duration-500 rounded-sm relative group overflow-hidden shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
              >
                {/* Micro-glow background on hover */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(212,175,55,0.05),transparent_60%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Top Section */}
                <div className="w-full flex flex-col items-center">
                  {/* Gold Circle Badge */}
                  <div className="w-14 h-14 rounded-full border border-brand-gold/55 flex items-center justify-center bg-brand-gold/5 mx-auto mb-6 text-brand-gold group-hover:scale-105 group-hover:border-brand-gold group-hover:bg-brand-gold/10 transition-all duration-500 relative">
                    <Icon className="w-5 h-5 stroke-[1.25]" />
                    {/* Pulsing ring on hover */}
                    <div className="absolute inset-0 rounded-full border border-brand-gold/0 group-hover:scale-120 group-hover:opacity-0 group-hover:border-brand-gold/40 transition-all duration-700 pointer-events-none" />
                  </div>

                  {/* Title & Japanese subtitle */}
                  <h3 className="text-brand-ivory text-lg font-serif mb-1.5 tracking-wide font-semibold group-hover:text-brand-gold transition-colors duration-300">
                    {item.title}
                  </h3>
                  <span className="block text-brand-gold/60 font-jp text-[10px] uppercase tracking-[0.25em] mb-4">
                    {item.jp}
                  </span>
                </div>

                {/* Description */}
                <p className="text-brand-ivory/70 text-xs leading-relaxed font-light mb-6 max-w-[240px]">
                  {item.desc}
                </p>

                {/* Bottom 4-dot menu bullet design from screenshot */}
                <div className="flex justify-center gap-2 mt-auto pt-2">
                  {[0, 1, 2, 3].map((dot) => (
                    <span 
                      key={dot} 
                      className={`w-1 h-1 rounded-full transition-all duration-300 ${
                        dot === idx % 4 
                          ? 'bg-brand-gold scale-125 shadow-[0_0_6px_rgba(212,175,55,0.8)]' 
                          : 'bg-brand-gold/20'
                      }`} 
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Booking & Pricing Section */}
        <div className="max-w-4xl mx-auto mt-16 pt-10 border-t border-brand-gold/15 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <span className="text-brand-ivory text-4xl font-serif">¥42,000</span>
            <span className="text-brand-ivory/60 text-xs ml-4 uppercase tracking-[0.2em] font-medium">per guest</span>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <button className="border border-brand-gold/40 text-brand-gold px-8 py-3 rounded-full text-[10px] tracking-[0.3em] uppercase hover:bg-brand-gold hover:text-brand-black hover:border-brand-gold transition-all duration-300 font-medium">
              Sake Pairing +¥18,000
            </button>
            <a 
              href="#reserve" 
              className="bg-brand-ivory text-brand-black px-8 py-3 rounded-full text-[10px] tracking-[0.3em] uppercase hover:bg-brand-gold hover:text-brand-black transition-all duration-300 font-bold text-center block"
            >
              Book Journey
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const BookingSystem = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    guests: '2',
    seating: 'counter',
    name: '',
    email: '',
    phone: '',
  });

  const slots = ['18:00', '18:30', '19:00', '20:30', '21:00'];

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  return (
    <section id="reserve" className="py-24 bg-brand-ivory paper-texture">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto flex flex-col lg:flex-row shadow-2xl overflow-hidden bg-white">
          <div className="w-full lg:w-2/5 bg-brand-black p-12 text-brand-ivory flex flex-col justify-between relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 opacity-10">
               <span className="text-9xl font-jp rotate-12 block">席</span>
             </div>
             
             <div>
              <h2 className="text-4xl font-serif mb-6 leading-tight">Secure Your Sanctuary</h2>
              <p className="text-brand-ivory/60 mb-12 text-sm leading-relaxed">
                Reservations are released 60 days in advance. For parties larger than 4, please contact us directly via telephone.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full border border-brand-gold/30 flex items-center justify-center text-brand-gold">
                    <Clock size={16} />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-widest text-brand-gold font-bold">Opening Hours</span>
                    <span className="text-sm font-medium">Tue–Sun, 18:00 – 23:00</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full border border-brand-gold/30 flex items-center justify-center text-brand-gold">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-widest text-brand-gold font-bold">Location</span>
                    <span className="text-sm font-medium">Ginza District, Tokyo</span>
                  </div>
                </div>
              </div>
             </div>

             <div className="mt-20 pt-8 border-t border-white/10 flex gap-4">
               <Instagram size={18} className="text-brand-gold cursor-pointer hover:text-brand-ivory" />
               <Facebook size={18} className="text-brand-gold cursor-pointer hover:text-brand-ivory" />
               <Globe size={18} className="text-brand-gold cursor-pointer hover:text-brand-ivory" />
             </div>
          </div>

          <div className="w-full lg:w-3/5 p-12">
            <div className="flex gap-4 mb-12">
              {[1, 2, 3].map((s) => (
                <div 
                  key={s} 
                  className={`flex-1 h-1 transition-all duration-500 ${step >= s ? 'bg-brand-gold' : 'bg-gray-100'}`} 
                />
              ))}
            </div>

            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h3 className="text-2xl font-serif mb-8 flex items-center gap-3 text-brand-black">
                    <Calendar className="text-brand-gold" />
                    Select Date & Guests
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-brand-black/60 mb-3 font-bold">Preference</label>
                      <select 
                        className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-brand-gold transition-colors appearance-none text-brand-black font-medium"
                        value={formData.guests}
                        onChange={(e) => setFormData({...formData, guests: e.target.value})}
                      >
                        <option value="1">1 Guest</option>
                        <option value="2">2 Guests</option>
                        <option value="3">3 Guests</option>
                        <option value="4">4 Guests</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-brand-black/60 mb-3 font-bold">Date</label>
                      <input 
                        type="date" 
                        className="w-full border-b border-gray-300 py-2.5 focus:outline-none focus:border-brand-gold transition-colors text-brand-black font-medium"
                        onChange={(e) => setFormData({...formData, date: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="mb-12">
                     <label className="block text-[10px] uppercase tracking-widest text-brand-black/60 mb-6 font-bold">Available Slots</label>
                     <div className="flex flex-wrap gap-3">
                        {slots.map(s => (
                          <button 
                            key={s}
                            onClick={() => setFormData({...formData, time: s})}
                            className={`px-6 py-3 border transition-all font-medium ${formData.time === s ? 'bg-brand-black text-brand-ivory border-brand-black' : 'border-gray-300 text-brand-black hover:border-brand-gold'}`}
                          >
                            {s}
                          </button>
                        ))}
                     </div>
                  </div>
                  <button 
                    onClick={nextStep}
                    disabled={!formData.date || !formData.time}
                    className="w-full bg-brand-gold text-brand-black font-bold h-14 uppercase tracking-[0.3em] text-[11px] hover:bg-brand-ivory transition-colors disabled:opacity-30"
                  >
                    Next Details
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h3 className="text-2xl font-serif mb-8 flex items-center gap-3 text-brand-black">
                    <Users className="text-brand-gold" />
                    Guest Information
                  </h3>
                  <div className="space-y-8 mb-12">
                    <input 
                      type="text" 
                      placeholder="Full Name"
                      className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-brand-gold transition-colors text-brand-black placeholder:text-gray-500 font-medium"
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                    <input 
                      type="email" 
                      placeholder="Email Address"
                      className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-brand-gold transition-colors text-brand-black placeholder:text-gray-500 font-medium"
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                    <input 
                      type="tel" 
                      placeholder="Phone Number"
                      className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-brand-gold transition-colors text-brand-black placeholder:text-gray-500 font-medium"
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  <div className="flex gap-4">
                    <button 
                      onClick={prevStep}
                      className="flex-1 border border-brand-black text-brand-black py-4 uppercase tracking-[0.3em] text-[11px] hover:bg-gray-50 transition-colors"
                    >
                      Back
                    </button>
                    <button 
                      onClick={nextStep}
                      disabled={!formData.name || !formData.email}
                      className="flex-[2] bg-brand-gold text-brand-black font-bold h-14 uppercase tracking-[0.3em] text-[11px] hover:bg-brand-ivory transition-colors disabled:opacity-30"
                    >
                      Complete Booking
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 rounded-full bg-green-50 text-green-500 mx-auto flex items-center justify-center mb-8">
                     <Award size={40} />
                  </div>
                  <h3 className="text-3xl font-serif mb-4 text-brand-charcoal italic">Request Confirmed</h3>
                  <p className="text-gray-500 mb-8 max-w-sm mx-auto leading-relaxed">
                    Arigatou, {formData.name}. We have received your request for {formData.guests} guests on {formData.date} at {formData.time}. A specialist from our omotenashi team will call you shortly.
                  </p>
                  <div className="bg-gray-50 p-6 inline-block rounded-xl border border-dashed border-gray-300">
                    <span className="text-[10px] tracking-widest uppercase text-gray-600 block mb-1 font-semibold">Ref ID</span>
                    <span className="font-mono font-bold text-brand-black text-lg tracking-wider">KAIYO-88219-X</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

const ChefSection = () => {
  return (
    <section id="chef" className="py-24 bg-brand-black relative">
       <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-20">
             <div className="w-full lg:w-1/2 order-2 lg:order-1">
               <span className="text-brand-gold text-[10px] tracking-[0.5em] uppercase mb-4 block">The Master</span>
               <h2 className="text-5xl font-serif text-brand-ivory mb-8 leading-tight">Master Kenji Satō</h2>
               <p className="text-brand-ivory/80 text-lg leading-relaxed mb-8 italic">
                 "Sushi is not just food; it is an intimate conversation between the hand, the blade, and the spirit of the fish. In 30 years, I have never cut the same piece of tuna twice."
               </p>
               <p className="text-brand-ivory/70 leading-relaxed mb-12">
                 Trained in the legendary kitchens of Tsukiji and Kyoto, Chef Satō has spent three decades refining a style that balances the wild intensity of the sea with the measured restraint of traditional Shinto-inspired precision. At Kaiyō, he leads a team of only four specialized artisans, each dedicated to a single element of the experience.
               </p>
               <div className="flex items-center gap-16">
                  <div className="w-24 h-24 border border-brand-gold rounded-full flex items-center justify-center">
                     <Quote className="text-brand-gold" size={32} />
                  </div>
                  <div className="h-[1px] flex-1 bg-brand-gold/20" />
               </div>
             </div>

             <div className="w-full lg:w-1/2 order-1 lg:order-2">
                <div className="relative">
                  <div className="absolute top-10 left-10 w-full h-full border border-brand-gold -z-10" />
                  <img 
                    src="https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1000&q=80"
                    alt="Chef Sato"
                    className="w-full aspect-square object-cover grayscale brightness-90 hover:grayscale-0 transition-all duration-1000"
                  />
                  <div className="absolute bottom-8 right-8 bg-brand-black/80 backdrop-blur-md p-6 border border-brand-gold/30">
                    <span className="block text-brand-gold font-jp text-3xl mb-1">佐藤</span>
                    <span className="block text-[10px] tracking-[0.3em] uppercase text-brand-ivory">Kenji Sato</span>
                  </div>
                </div>
             </div>
          </div>
       </div>
    </section>
  );
};

const GallerySection = () => {
    const images = [
        imgChristmasDinner,
        imgGrilledPrawn,
        imgNigiriWasabi,
        imgPrawnsPlates,
        imgShrimpsVeg,
        imgSushiSet
    ];

    return (
        <section id="gallery" className="py-24 bg-brand-ivory paper-texture">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-brand-gold text-[10px] tracking-[0.5em] uppercase mb-4 block">Immersion</span>
                    <h2 className="text-4xl font-serif text-brand-charcoal italic">The Visual Palette</h2>
                </div>
                
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                    {images.map((img, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: idx * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="aspect-[4/5] overflow-hidden group relative"
                        >
                            <img 
                                src={img} 
                                alt="Gallery visual" 
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-brand-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <div className="w-12 h-12 border border-brand-gold rounded-full flex items-center justify-center text-brand-gold">
                                    <ChevronRight />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Testimonials = () => {
    return (
        <section className="py-24 bg-brand-charcoal text-brand-ivory overflow-hidden relative">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto">
                    <div className="flex justify-center mb-16">
                        <div className="flex gap-2 text-brand-gold">
                            {[1, 2, 3, 4, 5].map(s => <Star key={s} className="fill-brand-gold" size={20} />)}
                        </div>
                    </div>

                    <div className="relative text-center">
                        <Quote size={80} className="absolute -top-10 -left-10 text-white opacity-[0.03]" />
                        <h3 className="text-2xl md:text-4xl font-serif leading-relaxed mb-12 italic font-light">
                            "An experience beyond words. Kaiyō is not just a meal; it is a meditation on the sea. Every bite is balanced with a clinical yet poetic precision that is rare even in the highest echelons of Tokyo."
                        </h3>
                        <div>
                             <span className="block text-brand-gold tracking-[0.3em] uppercase text-xs mb-2">Michelin Guide Reviewer</span>
                             <span className="text-brand-ivory/70 text-[10px] uppercase tracking-widest">2026 Edition</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Footer = () => {
    return (
        <footer className="bg-brand-black text-brand-ivory pt-24 pb-12 overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-10 h-10 border border-brand-gold rotate-45 flex items-center justify-center">
                                <span className="text-brand-gold text-xs -rotate-45 font-bold">K</span>
                            </div>
                            <span className="text-3xl font-serif tracking-widest uppercase">Kaiyō</span>
                        </div>
                        <p className="text-brand-ivory/80 max-w-sm leading-relaxed mb-8">
                            Authentic Japanese sea cuisine in the heart of Ginza. A 3-Michelin star journey into the soul of omotenashi and the spirit of the ocean.
                        </p>
                        <div className="flex gap-4">
                            {[Instagram, Facebook, Globe, Phone].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-brand-gold hover:border-brand-gold hover:bg-brand-gold hover:text-brand-black transition-all">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-brand-gold font-serif text-xl mb-8">Direct Access</h4>
                        <ul className="space-y-4">
                            {['Philosophy', 'Tasting Menu', 'Our Chef', 'Reservations', 'Location', 'Press'].map(item => (
                                <li key={item}>
                                    <a href="#" className="text-sm text-brand-ivory/80 hover:text-brand-gold tracking-wide transition-colors">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-brand-gold font-serif text-xl mb-8">Contacts</h4>
                        <div className="space-y-6">
                            <div>
                                <span className="block text-[10px] uppercase tracking-widest text-brand-ivory/60 mb-2">Telephone</span>
                                <span className="text-sm">+81 3-3567-8890</span>
                            </div>
                            <div>
                                <span className="block text-[10px] uppercase tracking-widest text-brand-ivory/60 mb-2">Location</span>
                                <span className="text-sm">4-6-1 Ginza, Chuo City, <br />Tokyo 104-0061, Japan</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pt-12 border-t border-brand-gold/15 flex flex-col lg:flex-row justify-between items-center gap-6">
                    <span className="text-[10px] tracking-[0.3em] uppercase text-brand-ivory/60 text-center lg:text-left">
                        © 2026 KAIYŌ SEA CUISINE. ALL RIGHTS RESERVED.
                    </span>
                    
                    {/* Developer Credit - Menelisi Ngwenya */}
                    <div className="flex flex-col sm:flex-row items-center gap-3 text-[10px] tracking-[0.3em] uppercase text-brand-ivory/60">
                        <div className="flex items-center gap-1.5 justify-center">
                            <span>Developed by</span>
                            <a
                                href="https://github.com/menelisingwenya"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-brand-gold hover:text-white font-medium transition-all duration-300 relative group/link"
                                style={{ textShadow: "0 0 1px transparent" }}
                            >
                                <Github size={12} className="opacity-80 group-hover/link:opacity-100 group-hover/link:scale-110 transition-all duration-300" />
                                <span className="hover:drop-shadow-[0_0_4px_rgba(212,175,55,0.6)] font-semibold">
                                    Menelisi Ngwenya
                                </span>
                                {/* Elegant expanding gold underline */}
                                <span className="absolute left-0 bottom-[-2px] w-0 h-[1px] bg-brand-gold group-hover/link:w-full transition-all duration-300" />
                            </a>
                        </div>
                        <span className="hidden sm:inline opacity-30">•</span>
                        <span className="px-3 py-0.5 border border-brand-gold/20 text-[8px] tracking-[0.15em] uppercase rounded-full text-brand-gold bg-brand-gold/5 font-semibold select-none shadow-[0_0_8px_rgba(212,175,55,0.05)]">
                            Mock Project
                        </span>
                    </div>

                    <div className="flex gap-8 text-[10px] tracking-[0.3em] uppercase text-brand-ivory/60 justify-center lg:justify-end">
                        <a href="#" className="hover:text-brand-gold transition-colors duration-300">Privacy Policy</a>
                        <a href="#" className="hover:text-brand-gold transition-colors duration-300">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

// --- Main App ---

export default function App() {
  return (
    <div className="bg-brand-black text-brand-ivory selection:bg-brand-gold selection:text-brand-black min-h-screen font-sans relative overflow-x-hidden">
      {/* Side Decorative Elements */}
      <div className="fixed left-4 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-12 items-center z-40">
        <div className="w-px h-24 bg-gradient-to-b from-transparent via-brand-gold/40 to-transparent"></div>
        <span className="side-text text-[8px] uppercase tracking-[0.5em] opacity-40 rotate-180">Authenticity • Mastery</span>
        <div className="w-px h-24 bg-gradient-to-b from-transparent via-brand-gold/40 to-transparent"></div>
      </div>

      <div className="fixed right-4 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-12 items-center z-40">
        <div className="w-px h-24 bg-gradient-to-b from-transparent via-brand-gold/40 to-transparent"></div>
        <span className="side-text text-[10px] uppercase tracking-[0.5em] opacity-80 text-brand-gold font-bold">Tokyo • Ginza District</span>
        <div className="w-px h-24 bg-gradient-to-b from-transparent via-brand-gold/40 to-transparent"></div>
      </div>

      <Navbar />
      <Hero />
      <Philosophy />
      <div className="bg-brand-ivory px-6 pb-12"><div className="brush-divider max-w-4xl mx-auto opacity-20" /></div>
      <SignatureDishes />
      <TastingMenu />
      <div className="bg-brand-black px-6"><div className="brush-divider max-w-2xl mx-auto opacity-10" /></div>
      <ChefSection />
      <BookingSystem />
      <div className="bg-brand-ivory px-6 pb-24"><div className="brush-divider max-w-md mx-auto opacity-30" /></div>
      <GallerySection />
      <Testimonials />
      <Footer />
    </div>
  );
}
