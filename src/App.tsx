import React, { useState } from 'react';
import {
  Phone,
  MapPin,
  Clock,
  Star,
  Calendar,
  User,
  MessageCircle,
  Activity,
  ShieldCheck,
  HeartPulse,
  Award,
  CheckCircle2,
  ChevronRight,
  Menu,
  X,
  ExternalLink,
  Stethoscope,
  Sparkles,
  ArrowRight,
  Clock3,
  Building2,
  ThumbsUp
} from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('Back Pain Treatment');
  
  // Appointment form state
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    service: 'Back Pain Treatment',
    date: '',
    time: '10:00 AM',
    message: ''
  });

  const [bookingSuccess, setBookingSuccess] = useState(false);

  const servicesList = [
    {
      title: 'Back Pain Treatment',
      desc: 'Advanced spinal decompression, ergonomic guidance, and targeted physiotherapy to relieve chronic and acute back pain.',
      icon: <Activity className="w-6 h-6 text-emerald-600" />,
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Neck Pain Treatment',
      desc: 'Relieve cervical stiffness, posture strain, and nerve compression with specialized manual therapy and exercises.',
      icon: <HeartPulse className="w-6 h-6 text-emerald-600" />,
      image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Sports Injury Rehabilitation',
      desc: 'Get back in the game faster with targeted ligament, tendon, and muscle recovery programs for athletes and active individuals.',
      icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Knee Pain Treatment',
      desc: 'Comprehensive care for ligament tears, meniscus injuries, patellar tendonitis, and osteoarthritis rehabilitation.',
      icon: <Stethoscope className="w-6 h-6 text-emerald-600" />,
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Shoulder Pain Treatment',
      desc: 'Specialized therapy for frozen shoulder, rotator cuff injuries, impingement, and post-dislocation recovery.',
      icon: <Activity className="w-6 h-6 text-emerald-600" />,
      image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Stroke Rehabilitation',
      desc: 'Empathetic neuro-rehabilitation to restore motor control, balance, and independence following neurological events.',
      icon: <Award className="w-6 h-6 text-emerald-600" />,
      image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Joint Pain Management',
      desc: 'Evidence-based electrotherapy and joint mobilization techniques to reduce inflammation and restore pain-free movement.',
      icon: <HeartPulse className="w-6 h-6 text-emerald-600" />,
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Post-Surgery Rehabilitation',
      desc: 'Safe, structured post-operative recovery protocols for joint replacements, spinal surgeries, and orthopedic procedures.',
      icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
      image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Muscle Strengthening',
      desc: 'Customized resistance and functional conditioning programs to rebuild muscular endurance and joint stability.',
      icon: <Activity className="w-6 h-6 text-emerald-600" />,
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Posture Correction',
      desc: 'Assess and correct postural imbalances caused by desk jobs, mobile usage, and structural alignment issues.',
      icon: <User className="w-6 h-6 text-emerald-600" />,
      image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Arthritis Management',
      desc: 'Gentle therapeutic exercises and pain management strategies to improve joint flexibility and daily quality of life.',
      icon: <HeartPulse className="w-6 h-6 text-emerald-600" />,
      image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Physical Rehabilitation',
      desc: 'Holistic physical therapy and mobility restoration programs tailored to individuals of all age groups.',
      icon: <Stethoscope className="w-6 h-6 text-emerald-600" />,
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80'
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSuccess(true);
    
    // Construct WhatsApp message
    const waMessage = `Hello Sree Veerabadra Physiotherapy Clinic,%0A%0AI would like to book an appointment:%0A*Name:* ${formData.name}%0A*Mobile:* ${formData.mobile}%0A*Service:* ${formData.service}%0A*Date:* ${formData.date}%0A*Time:* ${formData.time}%0A*Message:* ${formData.message}`;
    
    // Open WhatsApp after a brief delay
    setTimeout(() => {
      window.open(`https://wa.me/919550023127?text=${waMessage}`, '_blank');
    }, 1200);
  };

  const quickServiceSelect = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    setFormData(prev => ({ ...prev, service: serviceTitle }));
    const element = document.getElementById('appointment');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-emerald-100 selection:text-emerald-800">
      
      {/* Top Professional Announcement Bar */}
      <div className="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 text-slate-200 text-xs sm:text-sm py-2.5 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2 text-center md:text-left">
          <div className="flex items-center gap-4 flex-wrap justify-center md:justify-start">
            <span className="flex items-center gap-1.5 text-slate-300 hover:text-emerald-400 transition">
              <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Beside Hanuman Temple, Narsapur, Telangana 502313</span>
            </span>
            <span className="hidden lg:inline text-slate-600">|</span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Open Daily • Closes at 9:00 PM</span>
            </span>
          </div>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <div className="flex items-center gap-1.5 bg-amber-500/15 border border-amber-500/30 text-amber-300 px-2.5 py-0.5 rounded-full font-medium text-xs">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>5.0 Star Rating (37 Google Reviews)</span>
            </div>
            <a 
              href="tel:09550023127" 
              className="flex items-center gap-1.5 font-bold text-emerald-400 hover:text-emerald-300 transition"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>095500 23127</span>
            </a>
          </div>
        </div>
      </div>

      {/* Modern Navigation Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Clinic Brand Logo */}
          <a href="#home" className="flex items-center gap-3.5 group">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-600 via-teal-600 to-emerald-700 flex items-center justify-center text-white shadow-lg shadow-emerald-600/25 group-hover:scale-105 transition-all duration-300">
              <HeartPulse className="w-7 h-7" />
            </div>
            <div>
              <span className="block font-extrabold text-lg sm:text-xl text-slate-900 tracking-tight leading-tight group-hover:text-emerald-700 transition">
                Sree Veerabadra
              </span>
              <span className="block text-xs font-bold text-emerald-700 tracking-wider uppercase">
                Physiotherapy Clinic
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1.5 bg-slate-100/70 p-1.5 rounded-2xl border border-slate-200/60">
            <a href="#home" className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-emerald-700 hover:bg-white shadow-xs transition">Home</a>
            <a href="#about" className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-emerald-700 hover:bg-white transition">About</a>
            <a href="#services" className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-emerald-700 hover:bg-white transition">Services</a>
            <a href="#why-us" className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-emerald-700 hover:bg-white transition">Why Us</a>
            <a href="#reviews" className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-emerald-700 hover:bg-white transition">Reviews</a>
            <a href="#contact" className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-emerald-700 hover:bg-white transition">Contact</a>
          </nav>

          {/* Header Call to Actions */}
          <div className="hidden md:flex items-center gap-3">
            <a 
              href="tel:09550023127" 
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:border-emerald-600 hover:bg-emerald-50/50 hover:text-emerald-700 font-bold text-sm transition shadow-xs"
            >
              <Phone className="w-4 h-4 text-emerald-600" />
              <span>Call Now</span>
            </a>
            <a 
              href="#appointment" 
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md shadow-emerald-600/25 hover:shadow-lg transition transform hover:-translate-y-0.5"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </a>
          </div>

          {/* Mobile & Tablet Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-xl bg-slate-100 text-slate-800 hover:bg-emerald-100 hover:text-emerald-700 transition focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile / Tablet Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white/98 backdrop-blur-xl border-b border-slate-200 px-6 py-6 space-y-4 shadow-2xl animate-fadeIn">
            <div className="grid grid-cols-1 gap-2">
              <a 
                href="#home" 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-4 py-3 rounded-xl font-semibold text-slate-800 hover:bg-emerald-50 hover:text-emerald-700 transition"
              >
                <span>Home</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </a>
              <a 
                href="#about" 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-4 py-3 rounded-xl font-semibold text-slate-800 hover:bg-emerald-50 hover:text-emerald-700 transition"
              >
                <span>About Clinic</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </a>
              <a 
                href="#services" 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-4 py-3 rounded-xl font-semibold text-slate-800 hover:bg-emerald-50 hover:text-emerald-700 transition"
              >
                <span>Our Services</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </a>
              <a 
                href="#why-us" 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-4 py-3 rounded-xl font-semibold text-slate-800 hover:bg-emerald-50 hover:text-emerald-700 transition"
              >
                <span>Why Choose Us</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </a>
              <a 
                href="#reviews" 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-4 py-3 rounded-xl font-semibold text-slate-800 hover:bg-emerald-50 hover:text-emerald-700 transition"
              >
                <span>Patient Reviews</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </a>
              <a 
                href="#contact" 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-4 py-3 rounded-xl font-semibold text-slate-800 hover:bg-emerald-50 hover:text-emerald-700 transition"
              >
                <span>Contact & Location</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </a>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
              <a 
                href="tel:09550023127" 
                className="flex items-center justify-center gap-2 flex-1 py-3.5 rounded-xl border-2 border-emerald-600 text-emerald-700 font-bold text-sm hover:bg-emerald-50 transition"
              >
                <Phone className="w-4 h-4" />
                <span>Call 095500 23127</span>
              </a>
              <a 
                href="#appointment" 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 flex-1 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/30 transition"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 overflow-hidden bg-gradient-to-b from-teal-50/60 via-slate-50 to-white">
        <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-emerald-100/50 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/4"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 text-emerald-800 text-xs sm:text-sm font-semibold tracking-wide">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>Narsapur's Trusted 5.0 Star Physiotherapy Clinic</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                Move Better. <span className="text-emerald-600">Feel Better.</span> Live Better.
              </h1>
              
              <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Expert Physiotherapy Care led by experienced specialists to help you recover, restore mobility, and live pain-free without letting joint or muscle discomfort hold you back.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <a 
                  href="#appointment" 
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-3 transition transform hover:-translate-y-0.5"
                >
                  <Calendar className="w-5 h-5" />
                  <span>Book an Appointment</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a 
                  href="tel:09550023127" 
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-bold text-base flex items-center justify-center gap-3 shadow-xs transition"
                >
                  <Phone className="w-5 h-5 text-emerald-600" />
                  <span>Call 095500 23127</span>
                </a>
              </div>

              {/* Trust badges row */}
              <div className="pt-8 border-t border-slate-200/80 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 text-left">
                <div className="flex items-start gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0 text-emerald-700 font-bold">
                    <Star className="w-5 h-5 fill-emerald-600 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">5.0 Rating</h4>
                    <p className="text-xs text-slate-500">37+ Google Reviews</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0 text-emerald-700 font-bold">
                    <User className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Expert Physio</h4>
                    <p className="text-xs text-slate-500">Personalized Care</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0 text-emerald-700 font-bold">
                    <Clock3 className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Open Daily</h4>
                    <p className="text-xs text-slate-500">Closes at 9:00 PM</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Hero Image Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute -inset-2 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-3xl blur-lg opacity-25 animate-pulse-soft"></div>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-white">
                  <img 
                    src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80" 
                    alt="Physiotherapist assisting patient with mobility" 
                    className="w-full h-[420px] object-cover hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="flex text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400" />
                        ))}
                      </div>
                      <span className="text-xs font-bold bg-emerald-600 text-white px-2 py-0.5 rounded">Verified Clinic</span>
                    </div>
                    <p className="font-bold text-lg leading-snug">"Best clinic and experienced doctor. Very nice visiting for back & knee pain."</p>
                    <span className="text-xs text-slate-300 mt-1">- Satisfied Patient Review</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* About Our Clinic */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <img 
                    src="https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80" 
                    alt="Physiotherapy session" 
                    className="rounded-2xl shadow-md object-cover h-64 w-full"
                  />
                  <div className="bg-emerald-900 text-white p-6 rounded-2xl shadow-lg">
                    <div className="text-3xl font-extrabold text-emerald-400 mb-1">5.0 ⭐</div>
                    <div className="text-sm text-slate-200">Rated highest by patients across Narsapur for dedicated recovery care.</div>
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl">
                    <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-3">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-slate-900 mb-1">Trusted Expertise</h3>
                    <p className="text-xs text-slate-600">Advanced manual therapy and personalized rehabilitation programs.</p>
                  </div>
                  <img 
                    src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80" 
                    alt="Clinic care" 
                    className="rounded-2xl shadow-md object-cover h-56 w-full"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider">
                About Our Clinic
              </div>
              
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Dedicated to Your Pain-Free Recovery & Optimal Mobility
              </h2>
              
              <p className="text-slate-600 leading-relaxed">
                Welcome to <strong className="text-slate-900">Sree Veerabadra Physiotherapy Clinic</strong>, located conveniently beside the Hanuman Temple in Narsapur, Telangana. We are committed to delivering professional physiotherapy care designed to help patients recover from injuries, manage chronic pain, and restore full physical function.
              </p>

              <p className="text-slate-600 leading-relaxed">
                Our approach centers entirely around patient well-being. Whether you are dealing with debilitating back pain, neck stiffness, sports injuries, post-stroke rehabilitation, or post-surgery recovery, our personalized care plans ensure you receive targeted treatment tailored to your specific needs.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-start gap-3">
                  <div className="mt-1 bg-emerald-100 text-emerald-700 rounded-full p-1">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Patient-Focused Care</h4>
                    <p className="text-xs text-slate-500">Every treatment plan is built around your individual health goals.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1 bg-emerald-100 text-emerald-700 rounded-full p-1">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Personalized Rehabilitation</h4>
                    <p className="text-xs text-slate-500">Step-by-step guidance for faster and safer recovery.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1 bg-emerald-100 text-emerald-700 rounded-full p-1">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Professional Services</h4>
                    <p className="text-xs text-slate-500">Advanced modalities and proven physiotherapy techniques.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1 bg-emerald-100 text-emerald-700 rounded-full p-1">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Wellness & Mobility</h4>
                    <p className="text-xs text-slate-500">Focusing on long-term strength and injury prevention.</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex items-center gap-4">
                <a 
                  href="#appointment" 
                  className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-md transition flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Schedule Consultation</span>
                </a>
                <a 
                  href="tel:09550023127" 
                  className="px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm transition flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-emerald-600" />
                  <span>Call 095500 23127</span>
                </a>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-slate-100/70 border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              Comprehensive Care
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Our Professional Physiotherapy Services
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Explore our wide range of expert therapeutic treatments designed to alleviate pain, restore physical function, and improve your overall quality of life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesList.map((service, index) => (
              <div 
                key={index} 
                className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-emerald-500/50 transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-2.5 rounded-xl shadow-md">
                    {service.icon}
                  </div>
                  <span className="absolute bottom-3 left-4 text-white font-bold text-sm">
                    Sree Veerabadra Clinic
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {service.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                      Expert Care Available
                    </span>
                    <button 
                      onClick={() => quickServiceSelect(service.title)}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-600 hover:text-emerald-700 group-hover:translate-x-1 transition"
                    >
                      <span>Book Service</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                Why Choose Our Clinic
              </span>
              
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Committed to Excellence in Patient Recovery
              </h2>
              
              <p className="text-slate-600 leading-relaxed">
                At Sree Veerabadra Physiotherapy Clinic, we prioritize your health above everything else. Our dedicated care ensures you get back to your active lifestyle with confidence and peace of mind.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 font-bold">
                    01
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">Personalized Treatment Plans</h4>
                    <p className="text-xs text-slate-600 mt-0.5">No two patients are alike. We design customized recovery schedules based on thorough diagnosis.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 font-bold">
                    02
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">Patient-Centered Approach</h4>
                    <p className="text-xs text-slate-600 mt-0.5">We listen to your concerns, provide compassionate support, and guide you throughout your healing journey.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 font-bold">
                    03
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">Comfortable Environment</h4>
                    <p className="text-xs text-slate-600 mt-0.5">A clean, welcoming, and well-equipped clinic designed for peaceful healing and therapy.</p>
                  </div>
                </div>
              </div>

            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                <div className="bg-slate-50 border border-slate-200/80 p-8 rounded-2xl shadow-xs hover:shadow-lg transition">
                  <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-4">
                    <Activity className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">Focus on Long-Term Recovery</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Our goal is not just temporary pain relief, but permanent functional restoration and preventive strength building.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200/80 p-8 rounded-2xl shadow-xs hover:shadow-lg transition">
                  <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-4">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">Convenient Location</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Centrally located beside Hanuman Temple in Narsapur, Telangana, making it easily accessible for all residents.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200/80 p-8 rounded-2xl shadow-xs hover:shadow-lg transition">
                  <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-4">
                    <Clock className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">Extended Daily Hours</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Open daily with evening hours closing at 9:00 PM to accommodate your busy work and daily schedules.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200/80 p-8 rounded-2xl shadow-xs hover:shadow-lg transition">
                  <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-4">
                    <Star className="w-6 h-6 fill-white" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">5.0 Star Verified Rating</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Backed by 37+ genuine patient reviews praising our effective treatments and caring doctor experience.
                  </p>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Patient Reviews Section */}
      <section id="reviews" className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-4 max-w-2xl">
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/25 text-emerald-300 text-xs font-bold uppercase tracking-wider">
                Patient Testimonials
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Trusted by Patients Across Narsapur
              </h2>
              <p className="text-slate-300 text-base">
                Read what our patients have to say about their recovery journey at Sree Veerabadra Physiotherapy Clinic.
              </p>
            </div>

            <div className="bg-slate-800/80 border border-slate-700/80 p-6 rounded-2xl flex items-center gap-6 shadow-xl">
              <div>
                <div className="text-3xl font-black text-amber-400">5.0 / 5.0</div>
                <div className="flex text-amber-400 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
              </div>
              <div className="border-l border-slate-700 pl-6">
                <div className="font-bold text-sm">37+ Google Reviews</div>
                <a 
                  href="https://maps.app.goo.gl/2RRtwQJ4DabAiZnv6" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs text-emerald-400 hover:underline flex items-center gap-1 mt-1 font-semibold"
                >
                  <span>View on Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Review 1 */}
            <div className="bg-slate-800/90 border border-slate-700 p-8 rounded-2xl shadow-xl flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-200 text-sm leading-relaxed italic">
                  "This is number one clinic in Narsapur. Nice response and good treatment 👍. Highly professional and caring staff."
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-700 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm text-white">GV surgical & services</h4>
                  <p className="text-xs text-slate-400">Local Guide • 13 reviews</p>
                </div>
                <ThumbsUp className="w-4 h-4 text-emerald-400" />
              </div>
            </div>

            {/* Review 2 */}
            <div className="bg-slate-800/90 border border-slate-700 p-8 rounded-2xl shadow-xl flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-200 text-sm leading-relaxed italic">
                  "It's nice visiting Sree Veerabhadra physiotherapy clinic. Dr. Satheesh treated my grandfather who was paralysed. He treated very well and was very nice to the patient throughout his treatment..."
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-700 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm text-white">Saikiran Chatari</h4>
                  <p className="text-xs text-slate-400">Patient Family Member</p>
                </div>
                <ThumbsUp className="w-4 h-4 text-emerald-400" />
              </div>
            </div>

            {/* Review 3 */}
            <div className="bg-slate-800/90 border border-slate-700 p-8 rounded-2xl shadow-xl flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-200 text-sm leading-relaxed italic">
                  "Recommended by a friend... Found very helpful for my chronic neck pain... Finally I feel no pain after a week of treatment. Friendly physio with good knowledge and experience in the field. Thank you Dr. Satheesh!"
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-700 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm text-white">tri sutra</h4>
                  <p className="text-xs text-slate-400">Verified Patient</p>
                </div>
                <ThumbsUp className="w-4 h-4 text-emerald-400" />
              </div>
            </div>

          </div>

          <div className="text-center mt-12">
            <a 
              href="https://maps.app.goo.gl/2RRtwQJ4DabAiZnv6" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg transition"
            >
              <span>Read All 37 Reviews on Google Maps</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

        </div>
      </section>

      {/* Appointment Booking & WhatsApp Section */}
      <section id="appointment" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                Instant Booking
              </span>
              
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Book Your Appointment Today
              </h2>
              
              <p className="text-slate-600 leading-relaxed">
                Take the first step towards a pain-free life. Fill out the quick appointment form or instantly connect with our clinic receptionist via WhatsApp.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Direct Phone Inquiry</h4>
                    <a href="tel:09550023127" className="text-sm font-semibold text-emerald-600 hover:underline">095500 23127</a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">WhatsApp Instant Chat</h4>
                    <a href="https://wa.me/919550023127" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-emerald-600 hover:underline">Chat with Clinic (+91 95500 23127)</a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Working Hours</h4>
                    <p className="text-sm text-slate-600">Open Daily • Closes at 9:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white border border-slate-200/80 p-8 sm:p-10 rounded-3xl shadow-xl relative">
                
                {bookingSuccess ? (
                  <div className="text-center py-12 space-y-6">
                    <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold text-slate-900">Appointment Request Prepared!</h3>
                      <p className="text-slate-600 max-w-md mx-auto">
                        Your appointment details have been successfully prepared. WhatsApp is opening automatically with your booking message to Sree Veerabadra Physiotherapy Clinic.
                      </p>
                    </div>
                    <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                      <button 
                        onClick={() => setBookingSuccess(false)}
                        className="px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm transition"
                      >
                        Book Another Appointment
                      </button>
                      <a 
                        href={`https://wa.me/919550023127?text=Hello%20Clinic,%20I%20want%20to%20book%20an%20appointment%20for%20${encodeURIComponent(formData.name)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-md flex items-center justify-center gap-2"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Open WhatsApp Now</span>
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleBookingSubmit} className="space-y-5">
                    <h3 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center justify-between">
                      <span>Appointment Form</span>
                      <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">Secure & Fast</span>
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Patient Full Name *
                        </label>
                        <div className="relative">
                          <User className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                          <input 
                            type="text" 
                            name="name" 
                            required
                            placeholder="Enter your name" 
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 text-sm outline-none transition bg-slate-50/50"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Mobile Number *
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                          <input 
                            type="tel" 
                            name="mobile" 
                            required
                            placeholder="10-digit mobile number" 
                            value={formData.mobile}
                            onChange={handleInputChange}
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 text-sm outline-none transition bg-slate-50/50"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Required Service *
                        </label>
                        <select 
                          name="service"
                          value={formData.service}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 text-sm outline-none transition bg-slate-50/50"
                        >
                          {servicesList.map((s, idx) => (
                            <option key={idx} value={s.title}>{s.title}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Preferred Date *
                        </label>
                        <div className="relative">
                          <Calendar className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                          <input 
                            type="date" 
                            name="date" 
                            required
                            value={formData.date}
                            onChange={handleInputChange}
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 text-sm outline-none transition bg-slate-50/50"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Preferred Time Slot
                        </label>
                        <select 
                          name="time"
                          value={formData.time}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 text-sm outline-none transition bg-slate-50/50"
                        >
                          <option value="09:00 AM - 11:00 AM">09:00 AM - 11:00 AM</option>
                          <option value="11:00 AM - 01:00 PM">11:00 AM - 01:00 PM</option>
                          <option value="03:00 PM - 05:00 PM">03:00 PM - 05:00 PM</option>
                          <option value="05:00 PM - 07:00 PM">05:00 PM - 07:00 PM</option>
                          <option value="07:00 PM - 09:00 PM">07:00 PM - 09:00 PM</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Additional Notes / Pain Area
                        </label>
                        <input 
                          type="text" 
                          name="message" 
                          placeholder="Brief description of pain/injury" 
                          value={formData.message}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 text-sm outline-none transition bg-slate-50/50"
                        />
                      </div>
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-3 transition transform hover:-translate-y-0.5 mt-2"
                    >
                      <MessageCircle className="w-5 h-5" />
                      <span>Book via WhatsApp & Submit</span>
                    </button>
                    
                    <p className="text-center text-xs text-slate-500 pt-1">
                      Clicking this button will instantly open WhatsApp with your booking details pre-filled.
                    </p>
                  </form>
                )}

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white border-t border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              Get in Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Visit Our Clinic in Narsapur
            </h2>
            <p className="text-slate-600 text-base">
              We are conveniently located with easy access and dedicated care hours daily until 9:00 PM.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            
            <div className="bg-slate-50 border border-slate-200/80 p-8 rounded-2xl flex flex-col items-center text-center shadow-xs">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-5">
                <MapPin className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Clinic Location</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Sree Veerabadra Physiotherapy Clinic<br />
                Beside Hanuman Temple,<br />
                Narsapur, Telangana 502313
              </p>
              <a 
                href="https://maps.app.goo.gl/2RRtwQJ4DabAiZnv6" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-700 mt-auto bg-emerald-50 px-3.5 py-2 rounded-xl"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 p-8 rounded-2xl flex flex-col items-center text-center shadow-xs">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-5">
                <Phone className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Phone & WhatsApp</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Call us directly or send a message for instant appointment scheduling.
              </p>
              <div className="flex flex-col gap-2 w-full mt-auto">
                <a 
                  href="tel:09550023127" 
                  className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2.5 rounded-xl shadow-xs transition"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call: 095500 23127</span>
                </a>
                <a 
                  href="https://wa.me/919550023127" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs py-2.5 rounded-xl shadow-xs transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Chat</span>
                </a>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 p-8 rounded-2xl flex flex-col items-center text-center shadow-xs">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-5">
                <Clock className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Opening Hours</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Open Daily<br />
                Morning to Evening<br />
                <strong className="text-slate-900">Closing at 9:00 PM</strong>
              </p>
              <div className="mt-auto bg-emerald-50 text-emerald-800 font-semibold text-xs px-3.5 py-2 rounded-xl w-full">
                Appointments & Walk-ins Welcome
              </div>
            </div>

          </div>

          {/* Google Maps Embed representation / card */}
          <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-lg relative bg-slate-100 h-96 flex items-center justify-center">
            <div className="absolute inset-0">
              <iframe 
                title="Sree Veerabadra Physiotherapy Clinic Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3800.7!2d78.27!3d18.03!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDAxJzQ4LjAiTiA3OMKwMTYnMTIuMCJF!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full object-cover"
              ></iframe>
            </div>
            <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-xl max-w-sm border border-slate-200">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Sree Veerabadra Physiotherapy</h4>
                  <p className="text-xs text-slate-500">Beside Hanuman Temple, Narsapur</p>
                </div>
              </div>
              <a 
                href="https://maps.app.goo.gl/2RRtwQJ4DabAiZnv6" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block text-center w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-sm mt-3 transition"
              >
                Get Directions on Google Maps
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
            
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white">
                  <HeartPulse className="w-6 h-6" />
                </div>
                <div>
                  <span className="block font-extrabold text-lg text-white tracking-tight">
                    Sree Veerabadra
                  </span>
                  <span className="block text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                    Physiotherapy Clinic
                  </span>
                </div>
              </div>
              
              <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
                Professional physiotherapy care in Narsapur, Telangana. Dedicated to personalized rehabilitation, mobility restoration, and pain-free living.
              </p>

              <div className="flex items-center gap-3 pt-2">
                <div className="flex items-center gap-1 bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full text-xs font-semibold">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>5.0 Star Rating (37 Reviews)</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-4">Quick Links</h4>
              <ul className="space-y-2.5 text-sm">
                <li><a href="#home" className="hover:text-emerald-400 transition">Home</a></li>
                <li><a href="#about" className="hover:text-emerald-400 transition">About Clinic</a></li>
                <li><a href="#services" className="hover:text-emerald-400 transition">Our Services</a></li>
                <li><a href="#why-us" className="hover:text-emerald-400 transition">Why Choose Us</a></li>
                <li><a href="#reviews" className="hover:text-emerald-400 transition">Patient Reviews</a></li>
                <li><a href="#appointment" className="hover:text-emerald-400 transition">Book Appointment</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-4">Top Services</h4>
              <ul className="space-y-2.5 text-sm">
                <li><a href="#services" className="hover:text-emerald-400 transition">Back Pain Treatment</a></li>
                <li><a href="#services" className="hover:text-emerald-400 transition">Neck Pain Treatment</a></li>
                <li><a href="#services" className="hover:text-emerald-400 transition">Sports Injury Rehab</a></li>
                <li><a href="#services" className="hover:text-emerald-400 transition">Knee Pain Treatment</a></li>
                <li><a href="#services" className="hover:text-emerald-400 transition">Stroke Rehabilitation</a></li>
                <li><a href="#services" className="hover:text-emerald-400 transition">Post-Surgery Recovery</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-4">Contact Info</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                  <span>Beside Hanuman Temple, Narsapur, Telangana 502313</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                  <a href="tel:09550023127" className="hover:text-emerald-400">095500 23127</a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Open Daily (Closes at 9:00 PM)</span>
                </li>
              </ul>
            </div>

          </div>

          <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
            <p>© {new Date().getFullYear()} Sree Veerabadra Physiotherapy Clinic, Narsapur. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="https://maps.app.goo.gl/2RRtwQJ4DabAiZnv6" target="_blank" rel="noopener noreferrer" className="hover:text-slate-400 transition">Google Maps Profile</a>
              <a href="#appointment" className="hover:text-slate-400 transition">Book Consultation</a>
              <a href="tel:09550023127" className="hover:text-slate-400 transition">Emergency Call</a>
            </div>
          </div>

        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        <a 
          href="https://wa.me/919550023127?text=Hello%20Sree%20Veerabadra%20Physiotherapy%20Clinic,%20I%20would%20like%20to%20inquire%20about%20an%20appointment." 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-14 h-14 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition duration-300 group relative"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-7 h-7" />
          <span className="absolute right-16 bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-xl opacity-0 group-hover:opacity-100 transition whitespace-nowrap shadow-lg pointer-events-none">
            Chat on WhatsApp
          </span>
        </a>
        <a 
          href="tel:09550023127" 
          className="w-14 h-14 bg-slate-900 hover:bg-slate-800 text-emerald-400 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition duration-300 group relative md:hidden"
          aria-label="Call Clinic"
        >
          <Phone className="w-6 h-6" />
          <span className="absolute right-16 bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-xl opacity-0 group-hover:opacity-100 transition whitespace-nowrap shadow-lg pointer-events-none">
            Call 095500 23127
          </span>
        </a>
      </div>

    </div>
  );
}
