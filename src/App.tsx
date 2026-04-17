import { motion } from 'framer-motion';
import { ShieldCheck, Stethoscope, Sparkles, Smile, Star, Calendar, ArrowRight, Menu, X, CheckCircle2, ChevronRight, MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';
import { useState, useEffect } from 'react';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'nav-glass shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg outline outline-1 outline-gray-200 bg-teal-50 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-teal-600" />
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-900">[ gupta dental ]</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-[0.875rem] font-medium text-gray-600 hover:text-teal-600 transition-colors">Services</a>
            <a href="#about" className="text-[0.875rem] font-medium text-gray-600 hover:text-teal-600 transition-colors">About</a>
            <a href="#testimonials" className="text-[0.875rem] font-medium text-gray-600 hover:text-teal-600 transition-colors">Reviews</a>
            <a href="#book" className="text-[0.875rem] font-medium text-gray-600 hover:text-teal-600 transition-colors">Contact</a>
          </div>

          <div className="hidden md:flex">
            <a href="#book" className="bg-gray-900 text-white px-5 py-2.5 rounded-md text-[0.875rem] font-medium hover:bg-gray-800 transition-colors inline-flex items-center justify-center">
              Book Appointment <ArrowRight className="w-4 h-4 ml-2" />
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-slate-600">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-6 absolute w-full">
          <div className="flex flex-col space-y-4">
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-slate-700">Services</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-slate-700">About</a>
            <a href="#testimonials" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-slate-700">Reviews</a>
            <a href="#book" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-slate-700">Contact</a>
            <a href="#book" onClick={() => setMobileMenuOpen(false)} className="bg-teal-600 text-white px-4 py-3 rounded-xl text-center font-medium">
              Book Appointment
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Ambience */}
      <div className="beam-bg" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 text-teal-600 mb-6 font-semibold">
              <span className="text-[0.875rem]">Top Rated Dental Care</span>
            </div>
            
            <h1 className="text-[4rem] font-extrabold tracking-[-0.04em] text-gray-900 mb-4 leading-none">
              Your Smile. <br/><span className="text-gray-900">Perfected.</span>
            </h1>
            
            <p className="text-[1.125rem] text-gray-600 mb-8 max-w-[440px] leading-[1.5]">
              [Optional Tagline]. Experience minimal, pain-free dentistry in a calming environment designed for your comfort.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#book" className="bg-gray-900 text-white rounded-md px-5 py-2.5 font-medium inline-flex items-center justify-center hover:bg-gray-800 transition-colors">
                Book Appointment
              </a>
              <a href="tel:[Primary Number]" className="bg-white text-gray-900 border border-gray-200 rounded-md px-5 py-2.5 font-medium inline-flex items-center justify-center hover:bg-gray-50 transition-colors">
                 Call Us
              </a>
            </div>

            <div className="mt-8 flex items-center gap-10 border-t border-gray-200 pt-8">
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-teal-600">[Number]+</span>
                <span className="text-[0.75rem] uppercase tracking-[0.05em] text-gray-500">Patients Served</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-teal-600">[Years]+</span>
                <span className="text-[0.75rem] uppercase tracking-[0.05em] text-gray-500">Years of Operation</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-teal-600">[Rating]</span>
                <span className="text-[0.75rem] uppercase tracking-[0.05em] text-gray-500">Star Rating</span>
              </div>
            </div>
          </motion.div>

          {/* Right Image/Cards - abstracting the "hero section" reference */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:h-[600px] flex items-center justify-center"
          >
            {/* Main Visual - A clean abstract or photo placeholder with floating elements */}
            <div className="relative w-full max-w-md aspect-[4/5] rounded-[2.5rem] bg-gray-100 overflow-hidden shadow-xl">
               <img 
                  src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800" 
                  alt="Modern Dental Clinic" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/10 to-transparent" />
            </div>

            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-10 -left-10 md:left-0 bg-white border border-gray-200 shadow-lg px-4 py-3 rounded-2xl flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-teal-700" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">Dr. [Dr. Name]</p>
                <p className="text-xs text-slate-500">[Degrees] • [Field]</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-20 -right-4 md:-right-12 bg-white border border-gray-200 shadow-lg px-5 py-4 rounded-2xl flex flex-col gap-2"
            >
              <p className="text-[0.75rem] font-semibold text-gray-500 uppercase tracking-wide">Available Services</p>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600" />
                <span className="text-sm font-medium text-gray-800">Advanced Implants</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600" />
                <span className="text-sm font-medium text-gray-800">Invisible Aligners</span>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ValueProp() {
  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-[-0.04em] text-gray-900 mb-6">
            Redefining dental care. <span className="text-gray-500">Precision & comfort.</span>
          </h2>
          <p className="text-lg text-gray-600">
            [ gupta dental ] is equipped with state-of-the-art technology to ensure your visit is efficient, painless, and completely tailored to your needs.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid md:grid-cols-3 gap-6 auto-rows-[minmax(0,1fr)]">
          {/* Card 1 */}
          <div className="service-card text-center items-center">
            <div className="w-16 h-16 rounded-xl bg-teal-50 flex items-center justify-center mb-6">
              <Stethoscope className="w-8 h-8 text-teal-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Expert Care</h3>
            <p className="text-sm text-gray-600">Led by Dr. [Dr. Name] with [Years] years of specialized experience in [Field].</p>
          </div>

          {/* Card 2 */}
          <div className="service-card text-center items-center">
            <div className="w-16 h-16 rounded-xl bg-teal-50 flex items-center justify-center mb-6">
              <ShieldCheck className="w-8 h-8 text-teal-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Advanced Tech</h3>
            <p className="text-sm text-gray-600">State-of-the-art equipment for precise diagnostics and minimally invasive treatments.</p>
          </div>

          {/* Card 3 */}
          <div className="service-card text-center items-center">
            <div className="w-16 h-16 rounded-xl bg-teal-50 flex items-center justify-center mb-6">
              <Smile className="w-8 h-8 text-teal-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Painless Experience</h3>
            <p className="text-sm text-gray-600">A calming environment designed to alleviate anxiety and make your visit comfortable.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    {
      title: "General Dentistry",
      benefit: "Comprehensive care for lasting oral health.",
      icon: <Stethoscope className="w-6 h-6" />,
      color: "from-slate-800 to-slate-900",
      textColor: "text-white",
      iconBox: "bg-white/10"
    },
    {
      title: "Cosmetic Dentistry",
      benefit: "Enhance your smile with pristine aesthetics.",
      icon: <Sparkles className="w-6 h-6" />,
      color: "from-teal-500 to-teal-600",
      textColor: "text-white",
      iconBox: "bg-white/20"
    },
    {
      title: "Orthodontics",
      benefit: "Straighten teeth with modern, invisible aligners.",
      icon: <Smile className="w-6 h-6" />,
      color: "from-white to-slate-50",
      textColor: "text-slate-900",
      iconBox: "bg-teal-100 text-teal-700",
      border: "border border-slate-200"
    }
  ];

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-16 md:flex md:justify-between md:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-[-0.04em] text-gray-900 mb-4">
              Comprehensive Dental Services
            </h2>
            <p className="text-lg text-gray-600">
              Tailored treatments to maintain, restore, and enhance your smile.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <div 
              key={idx}
              className="service-card flex flex-col h-full bg-white transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600">
                  {service.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{service.title}</h3>
              </div>
              <p className="text-sm text-gray-600">
                {service.benefit}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const testimonials = [
    { name: "Sarah W.", rating: 5, text: "The most painless dental experience I've ever had. Dr. [Dr. Name] is incredibly skilled and patient." },
    { name: "Michael T.", rating: 5, text: "State of the art facility. My cosmetic procedure results exceeded all expectations." },
    { name: "Jessica R.", rating: 4.8, text: "Transparent pricing, no waiting time, and a very calming environment. Highly recommend." },
    { name: "David L.", rating: 5, text: "Got my aligners here. The process was smooth, and the tech they use is amazing." },
    { name: "Emma H.", rating: 4.9, text: "I used to have dental anxiety, but the team here made me feel completely at ease." },
    { name: "Robert K.", rating: 5, text: "Professional, clean, and highly efficient. Best clinic in [City, State, Country]." },
  ];

  return (
    <section id="testimonials" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-[-0.04em] text-gray-900 mb-4">
          Trusted by <span className="text-teal-600">Patients</span>
        </h2>
        <p className="text-lg text-gray-600 mb-16 max-w-2xl mx-auto">
          Hear from those who have transformed their smiles and their confidence with us.
        </p>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6 text-left">
          {testimonials.map((t, idx) => (
            <div key={idx} className="service-card break-inside-avoid">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-gray-900">{t.name}</h4>
                <div className="flex items-center gap-1">
                   <span className="font-bold text-sm text-gray-500">{t.rating}</span>
                   <Star className="w-3 h-3 text-teal-600 fill-teal-600" />
                </div>
              </div>
              <p className="text-gray-600 text-[0.8125rem] leading-relaxed">"{t.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BookingCTA() {
  return (
    <section id="book" className="py-24 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-[2.5rem] leading-tight font-extrabold tracking-[-0.04em] text-gray-900 mb-4">
              Fast Booking
            </h2>
            <p className="text-[1.125rem] text-gray-600 mb-8 max-w-sm">
              Secure your slot today. Emergency available: [Yes/No]. Same-day booking: [Yes/No].
            </p>
          </div>

          <div className="w-full md:w-[480px] booking-card">
              <h3 className="text-[1.125rem] font-bold text-gray-900 mb-4">Book Appointment</h3>
              <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-3">
                  <input type="text" placeholder="Full Name" className="w-full p-2.5 border border-gray-200 rounded-md text-[0.8125rem] bg-[#FAFAFA] focus:outline-none focus:ring-1 focus:ring-teal-600" />
                  <input type="tel" placeholder="Phone Number" className="w-full p-2.5 border border-gray-200 rounded-md text-[0.8125rem] bg-[#FAFAFA] focus:outline-none focus:ring-1 focus:ring-teal-600" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <select className="w-full p-2.5 border border-gray-200 rounded-md text-[0.8125rem] bg-[#FAFAFA] text-gray-600 appearance-none focus:outline-none focus:ring-1 focus:ring-teal-600">
                     <option value="">Select Service</option>
                     <option value="general">General Dentistry</option>
                     <option value="cosmetic">Cosmetic</option>
                     <option value="orthodontics">Orthodontics</option>
                  </select>
                  <input type="date" className="w-full p-2.5 border border-gray-200 rounded-md text-[0.8125rem] bg-[#FAFAFA] text-gray-600 focus:outline-none focus:ring-1 focus:ring-teal-600" />
                </div>
                <button type="submit" className="w-full mt-2 py-3 rounded-md bg-teal-600 text-white font-semibold text-sm hover:bg-teal-700 transition-colors">
                  Secure My Slot
                </button>
              </form>
          </div>

        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <span className="font-bold text-lg tracking-tight text-teal-600 uppercase">Gupta Dental</span>
            </div>
            <p className="text-gray-600 text-sm max-w-sm mb-4 leading-relaxed">
              Premium dental care combining world-class expertise with a minimal, high-clarity clinical experience.
            </p>
          </div>

          <div>
             <h4 className="font-bold text-gray-900 mb-4 text-sm">Contact</h4>
             <ul className="space-y-2 text-gray-600 text-[0.8125rem]">
               <li>
                 [Full Address]<br/>[City, State, Country]
               </li>
               <li className="pt-2">
                 [Primary Number]<br/>[Email Address]
               </li>
             </ul>
          </div>

          <div>
             <h4 className="font-bold text-gray-900 mb-4 text-sm">Hours</h4>
             <ul className="space-y-2 text-gray-600 text-[0.8125rem]">
               <li className="flex justify-between">
                 <span>Mon-Sat</span>
                 <span className="font-medium text-gray-900">[Time]</span>
               </li>
             </ul>
          </div>

        </div>
        
        <div className="pt-8 border-t border-gray-100 flex justify-between items-center text-[0.75rem] text-gray-500">
          <p>© {new Date().getFullYear()} Gupta Dental. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen selection:bg-teal-100 selection:text-teal-900">
      <Navbar />
      <main>
        <Hero />
        <ValueProp />
        <Services />
        <Testimonials />
        <BookingCTA />
      </main>
      <Footer />
    </div>
  );
}

