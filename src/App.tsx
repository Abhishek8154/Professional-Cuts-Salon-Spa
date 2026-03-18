/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Scissors, 
  Sparkles, 
  Heart, 
  Star, 
  MapPin, 
  Phone, 
  Clock, 
  Instagram, 
  Facebook, 
  MessageCircle, 
  Menu, 
  X, 
  ChevronRight,
  CheckCircle2,
  Calendar,
  User,
  Mail,
  Send
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-salon-primary/95 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 border border-salon-accent flex items-center justify-center text-salon-accent">
            <Scissors size={24} strokeWidth={1.5} />
          </div>
          <div className="flex flex-col">
            <span className={`text-xl font-serif font-bold tracking-widest uppercase ${scrolled ? 'text-white' : 'text-salon-primary'}`}>
              Professional <span className="text-salon-accent">Cuts</span>
            </span>
            <span className={`text-[10px] tracking-[0.3em] uppercase ${scrolled ? 'text-salon-accent' : 'text-salon-primary/60'}`}>Salon & Spa</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-xs uppercase tracking-[0.2em] font-medium transition-colors ${scrolled ? 'text-white/80 hover:text-salon-accent' : 'text-salon-primary hover:text-salon-accent'}`}
            >
              {link.name}
            </a>
          ))}
          <a href="#contact" className="btn-primary">Book Now</a>
        </div>

        {/* Mobile Toggle */}
        <button className={`${scrolled ? 'text-white' : 'text-salon-primary'} md:hidden`} onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-salon-primary shadow-2xl overflow-hidden flex flex-col items-center gap-8 py-12 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-xs uppercase tracking-[0.3em] text-white/80 hover:text-salon-accent"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a href="#contact" className="btn-primary" onClick={() => setIsOpen(false)}>Book Now</a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-salon-bg">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-salon-primary z-0 hidden lg:block" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-20 items-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px w-12 bg-salon-accent" />
            <span className="text-salon-accent text-xs font-bold tracking-[0.4em] uppercase">
              Exclusively for Ladies
            </span>
          </div>
          <h1 className="heading-lg mb-8 text-salon-primary">
            Professional Cuts <br />
            <span className="italic font-normal text-salon-accent">Salon & Spa</span>
          </h1>
          <p className="text-lg text-muted mb-12 max-w-md">
            Elevating beauty through precision and luxury. Experience premium ladies hair and beauty services in Andheri East, Mumbai.
          </p>
          <div className="flex flex-wrap gap-6">
            <a href="#contact" className="btn-primary">
              Book Appointment
            </a>
            <a href="tel:+918291377967" className="btn-secondary">
              Call Now
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative z-10 rounded-none overflow-hidden shadow-[40px_40px_0px_0px_rgba(197,160,89,0.1)] aspect-[4/5] border border-salon-accent/20">
            <img 
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800&h=1000" 
              alt="Luxury Salon Experience" 
              className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-12 -left-12 w-48 h-48 border border-salon-accent/10 rounded-full z-0" />
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="grid grid-cols-2 gap-6">
            <div className="pt-12">
              <img 
                src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=400&h=600" 
                alt="Salon Detail" 
                className="rounded-none shadow-2xl border border-salon-accent/10"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=400&h=600" 
                alt="Salon Interior" 
                className="rounded-none shadow-2xl border border-salon-accent/10"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-salon-accent/5 rounded-full blur-2xl -z-10" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-8 bg-salon-accent" />
            <span className="text-salon-accent font-bold tracking-[0.3em] uppercase text-xs">Our Heritage</span>
          </div>
          <h2 className="heading-md">Elegance in Every Detail</h2>
          <p className="text-muted mb-8 text-lg">
            Professional Cuts Salon & Spa is a premier ladies-only sanctuary in Andheri East, Mumbai. We specialize in high-end hair styling, skincare, and luxury beauty treatments.
          </p>
          <p className="text-muted mb-12">
            Our mission is to provide a sophisticated environment where modern women can escape the city's hustle and indulge in world-class beauty services. We combine traditional expertise with modern techniques to deliver exceptional results.
          </p>
          <div className="grid grid-cols-2 gap-10">
            <div className="space-y-4">
              <div className="text-salon-accent"><Scissors size={28} strokeWidth={1} /></div>
              <h4 className="font-serif text-xl font-bold">Artisan Styling</h4>
              <p className="text-xs text-muted uppercase tracking-widest">Precision cuts</p>
            </div>
            <div className="space-y-4">
              <div className="text-salon-accent"><Sparkles size={28} strokeWidth={1} /></div>
              <h4 className="font-serif text-xl font-bold">Premium Care</h4>
              <p className="text-xs text-muted uppercase tracking-widest">Luxury products</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Hair Design",
      desc: "Bespoke cuts and styling that define your unique elegance.",
      icon: <Scissors size={32} strokeWidth={1} />
    },
    {
      title: "Skin Rejuvenation",
      desc: "Advanced facials and treatments for a timeless, radiant glow.",
      icon: <Heart size={32} strokeWidth={1} />
    },
    {
      title: "Color Artistry",
      desc: "Sophisticated coloring techniques using world-class pigments.",
      icon: <Sparkles size={32} strokeWidth={1} />
    },
    {
      title: "Bridal Couture",
      desc: "Exquisite makeup and styling for the most memorable moments.",
      icon: <Star size={32} strokeWidth={1} />
    }
  ];

  return (
    <section id="services" className="section-padding bg-salon-bg">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
        <div className="max-w-xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-8 bg-salon-accent" />
            <span className="text-salon-accent font-bold tracking-[0.3em] uppercase text-xs">The Collection</span>
          </div>
          <h2 className="heading-md mb-0">Our Signature Services</h2>
        </div>
        <p className="text-muted max-w-sm text-right hidden md:block">
          Curated treatments designed exclusively for the modern woman who values quality and precision.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-salon-accent/10 border border-salon-accent/10">
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="bg-white p-12 group hover:bg-salon-primary transition-all duration-500"
          >
            <div className="text-salon-accent mb-10 group-hover:scale-110 transition-transform duration-500">
              {service.icon}
            </div>
            <h3 className="text-2xl font-serif font-bold mb-4 group-hover:text-white transition-colors">{service.title}</h3>
            <p className="text-sm text-muted group-hover:text-white/60 transition-colors">{service.desc}</p>
            <div className="mt-10 h-px w-0 group-hover:w-full bg-salon-accent transition-all duration-500" />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const features = [
    { title: "Artisan Stylists", icon: <User size={24} strokeWidth={1} /> },
    { title: "Luxury Formulations", icon: <Sparkles size={24} strokeWidth={1} /> },
    { title: "Sanitized Sanctuary", icon: <CheckCircle2 size={24} strokeWidth={1} /> },
    { title: "Advanced Technology", icon: <Scissors size={24} strokeWidth={1} /> },
    { title: "Transparent Value", icon: <Star size={24} strokeWidth={1} /> },
    { title: "Bespoke Experience", icon: <Heart size={24} strokeWidth={1} /> },
  ];

  return (
    <section className="section-padding bg-salon-primary text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-8 bg-salon-accent" />
            <span className="text-salon-accent font-bold tracking-[0.3em] uppercase text-xs">The Difference</span>
          </div>
          <h2 className="heading-md text-white">Why Professional Cuts?</h2>
          <p className="text-white/60 mb-12 text-lg">
            We redefine the salon experience by focusing on the intersection of artistry and well-being.
          </p>
          <div className="grid sm:grid-cols-2 gap-y-10 gap-x-12">
            {features.map((feature, index) => (
              <div key={index} className="space-y-4">
                <div className="text-salon-accent">
                  {feature.icon}
                </div>
                <h4 className="font-serif text-lg font-bold tracking-tight">{feature.title}</h4>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <img 
            src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=800&h=800" 
            alt="Salon Ambience" 
            className="rounded-none shadow-2xl grayscale-[0.3]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-10 -left-10 bg-salon-accent p-10 text-salon-primary">
            <p className="text-5xl font-serif font-bold">10+</p>
            <p className="text-xs uppercase tracking-widest font-bold mt-2">Years of Excellence</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const images = [
    "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=600&h=600",
    "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=600&h=600",
    "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=600&h=600",
    "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=600&h=600",
    "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=600&h=600",
    "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=600&h=600",
  ];

  return (
    <section id="gallery" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto text-center mb-20">
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="h-px w-8 bg-salon-accent" />
          <span className="text-salon-accent font-bold tracking-[0.3em] uppercase text-xs">Visual Story</span>
          <div className="h-px w-8 bg-salon-accent" />
        </div>
        <h2 className="heading-md">The Gallery</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-1">
        {images.map((img, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group relative overflow-hidden aspect-square"
          >
            <img 
              src={img} 
              alt={`Gallery ${index + 1}`} 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[0.2] group-hover:grayscale-0"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-salon-primary/60 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
              <div className="w-12 h-12 border border-salon-accent flex items-center justify-center text-salon-accent">
                <Sparkles size={20} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "Priya Sharma",
      text: "The most sophisticated salon experience in Mumbai. The attention to detail is unmatched.",
      rating: 5
    },
    {
      name: "Anjali Gupta",
      text: "My bridal styling was handled with such grace and expertise. I felt like royalty.",
      rating: 5
    },
    {
      name: "Sneha Patil",
      text: "A true sanctuary for women. The ambiance alone is worth the visit.",
      rating: 5
    }
  ];

  return (
    <section className="section-padding bg-salon-bg">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="heading-md">Client Reflections</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-12 border border-salon-accent/10 relative"
            >
              <div className="absolute -top-4 left-12 bg-salon-accent text-salon-primary px-4 py-1 text-[10px] uppercase tracking-widest font-bold">
                Verified
              </div>
              <div className="flex gap-1 mb-8 text-salon-accent">
                {[...Array(review.rating)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
              </div>
              <p className="text-muted italic mb-10 text-lg">"{review.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 border border-salon-accent flex items-center justify-center font-serif text-lg font-bold text-salon-primary">
                  {review.name[0]}
                </div>
                <span className="font-serif font-bold text-lg tracking-tight">{review.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-8 bg-salon-accent" />
            <span className="text-salon-accent font-bold tracking-[0.3em] uppercase text-xs">Connect</span>
          </div>
          <h2 className="heading-md">Visit the Sanctuary</h2>
          <p className="text-muted mb-12 text-lg">
            We invite you to experience the pinnacle of beauty care. Our experts are ready to welcome you.
          </p>

          <div className="space-y-10">
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 border border-salon-accent flex items-center justify-center text-salon-accent flex-shrink-0">
                <MapPin size={24} strokeWidth={1} />
              </div>
              <div>
                <h4 className="font-serif text-xl font-bold mb-2">Location</h4>
                <p className="text-sm text-muted leading-relaxed">
                  Shop No. 2, I Wing, Maheshwari Nagar, Rd Number 16,<br />
                  near Suncity CHS, Pandit Dindayala Upadhaya Nagar,<br />
                  Andheri East, Mumbai, Maharashtra 400093, India
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-12 h-12 border border-salon-accent flex items-center justify-center text-salon-accent flex-shrink-0">
                <Phone size={24} strokeWidth={1} />
              </div>
              <div>
                <h4 className="font-serif text-xl font-bold mb-2">Inquiries</h4>
                <p className="text-sm text-muted">+91 8291377967</p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-12 h-12 border border-salon-accent flex items-center justify-center text-salon-accent flex-shrink-0">
                <Clock size={24} strokeWidth={1} />
              </div>
              <div>
                <h4 className="font-serif text-xl font-bold mb-2">Hours</h4>
                <p className="text-sm text-muted uppercase tracking-widest">Mon - Sun: 10:00 AM - 9:00 PM</p>
              </div>
            </div>
          </div>

          <div className="mt-16">
            <a 
              href="https://wa.me/918291377967" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 border border-salon-primary px-8 py-4 text-xs uppercase tracking-[0.3em] font-bold hover:bg-salon-primary hover:text-white transition-all"
            >
              <MessageCircle size={18} /> WhatsApp Inquiry
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-salon-bg p-12 md:p-16 border border-salon-accent/10"
        >
          <h3 className="text-3xl font-serif font-bold mb-10">Reserve Your Session</h3>
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-salon-primary/60">Full Name</label>
              <input type="text" placeholder="Enter your name" className="w-full bg-transparent border-b border-salon-primary/20 py-3 outline-none focus:border-salon-accent transition-all text-sm" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-salon-primary/60">Phone Number</label>
              <input type="tel" placeholder="Enter your number" className="w-full bg-transparent border-b border-salon-primary/20 py-3 outline-none focus:border-salon-accent transition-all text-sm" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-salon-primary/60">Service Selection</label>
              <select className="w-full bg-transparent border-b border-salon-primary/20 py-3 outline-none focus:border-salon-accent transition-all text-sm appearance-none">
                <option>Select a Service</option>
                <option>Hair Design</option>
                <option>Skin Rejuvenation</option>
                <option>Color Artistry</option>
                <option>Bridal Couture</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-salon-primary/60">Preferred Date</label>
              <input type="date" className="w-full bg-transparent border-b border-salon-primary/20 py-3 outline-none focus:border-salon-accent transition-all text-sm" />
            </div>
            <button type="submit" className="btn-primary w-full mt-8">
              Request Booking
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

const MapSection = () => {
  return (
    <section className="h-[450px] w-full bg-gray-100">
      <iframe 
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.006240213!2d72.8683!3d19.11!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c83f33333333%3A0x3333333333333333!2sProfessional%20Cuts%20Salon%20%26%20Spa!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
        width="100%" 
        height="100%" 
        style={{ border: 0 }} 
        allowFullScreen 
        loading="lazy" 
        referrerPolicy="no-referrer-when-downgrade"
        title="Salon Location"
      ></iframe>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="section-padding bg-salon-accent text-salon-primary text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto"
      >
        <h2 className="heading-md text-salon-primary mb-6">Experience the Art of Beauty</h2>
        <p className="text-xl opacity-80 mb-12 font-serif italic">
          Reserve your bespoke beauty session today at Professional Cuts Salon & Spa.
        </p>
        <a href="#contact" className="bg-salon-primary text-salon-accent px-12 py-5 rounded-none font-bold text-xs uppercase tracking-[0.4em] hover:bg-salon-primary/90 transition-all shadow-2xl inline-block">
          Book Your Session
        </a>
      </motion.div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-salon-primary text-white pt-24 pb-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 border border-salon-accent flex items-center justify-center text-salon-accent">
              <Scissors size={20} strokeWidth={1} />
            </div>
            <span className="text-xl font-serif font-bold tracking-widest uppercase">
              Professional <span className="text-salon-accent">Cuts</span>
            </span>
          </div>
          <p className="text-white/40 text-sm leading-relaxed font-light">
            Redefining beauty standards through precision, luxury, and a commitment to the modern woman's sanctuary.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/40 hover:text-salon-accent transition-colors">
              <Instagram size={20} />
            </a>
            <a href="#" className="text-white/40 hover:text-salon-accent transition-colors">
              <Facebook size={20} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-salon-accent mb-8">Navigation</h4>
          <ul className="space-y-4 text-white/40 text-xs uppercase tracking-widest">
            <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
            <li><a href="#about" className="hover:text-white transition-colors">The Story</a></li>
            <li><a href="#services" className="hover:text-white transition-colors">Collection</a></li>
            <li><a href="#gallery" className="hover:text-white transition-colors">Gallery</a></li>
            <li><a href="#contact" className="hover:text-white transition-colors">Connect</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-salon-accent mb-8">The Collection</h4>
          <ul className="space-y-4 text-white/40 text-xs uppercase tracking-widest">
            <li>Hair Design</li>
            <li>Skin Rejuvenation</li>
            <li>Color Artistry</li>
            <li>Bridal Couture</li>
            <li>Artisan Care</li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-salon-accent mb-8">Connect</h4>
          <ul className="space-y-6 text-white/40 text-xs leading-relaxed">
            <li className="flex items-start gap-4">
              <MapPin size={16} className="text-salon-accent flex-shrink-0" />
              <span className="uppercase tracking-widest">Andheri East, Mumbai 400093</span>
            </li>
            <li className="flex items-center gap-4">
              <Phone size={16} className="text-salon-accent flex-shrink-0" />
              <span>+91 8291377967</span>
            </li>
            <li className="flex items-center gap-4">
              <Clock size={16} className="text-salon-accent flex-shrink-0" />
              <span className="uppercase tracking-widest">10:00 AM - 9:00 PM</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-12 border-t border-white/5 text-center text-white/20 text-[10px] uppercase tracking-[0.4em]">
        <p>© {new Date().getFullYear()} Professional Cuts Salon & Spa. Crafted for Excellence.</p>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen selection:bg-salon-accent selection:text-salon-primary">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Gallery />
        <Testimonials />
        <Contact />
        <MapSection />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
