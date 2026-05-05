"use client";
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Wifi, Coffee, Car, Shield, CheckCircle2, Play } from 'lucide-react';
import Notification from '@/components/Notification';

export default function Home() {
  const features = [
    { icon: <Wifi size={28} />, title: "High-Speed WiFi", desc: "Seamless connectivity" },
    { icon: <Coffee size={28} />, title: "Premium Dining", desc: "Exquisite culinary delights" },
    { icon: <Car size={28} />, title: "Valet Parking", desc: "Secure & convenient" },
    { icon: <Shield size={28} />, title: "24/7 Security", desc: "Your safety first" },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <div className="flex flex-col w-full overflow-x-hidden bg-accent">
      {/* Hero Section with Lumea Style Overlay */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center text-white">
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-primary/90 z-10" />
        <div
          className="absolute inset-0 bg-cover bg-center z-0 animate-slow-zoom"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')" }}
        ></div>

        <div className="relative z-20 container mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            animate="show"
            variants={container}
          >
            <motion.div variants={item} className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-full border border-white/30 flex items-center justify-center backdrop-blur-md">
                <Star className="text-secondary fill-secondary" size={24} />
              </div>
            </motion.div>

            <motion.h1 variants={item} className="text-5xl md:text-7xl lg:text-9xl font-serif font-bold mb-6 leading-tight tracking-tight drop-shadow-2xl">
              Chandradeep <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400">Regency</span>
            </motion.h1>

            <motion.p variants={item} className="text-lg md:text-2xl mb-12 max-w-2xl mx-auto text-gray-200 font-light leading-relaxed drop-shadow-md">
              Experience the perfect blend of modern elegance and traditional hospitality.
              Your sanctuary of comfort in the heart of the city.
            </motion.p>

            <motion.div variants={item} className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link href="/booking" className="bg-secondary hover:bg-white hover:text-primary text-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-glow hover:shadow-xl transform hover:-translate-y-1 uppercase tracking-widest text-sm">
                Book Your Stay
              </Link>
              <Link href="/rooms" className="group flex items-center gap-4 text-white font-medium hover:text-secondary transition-colors uppercase tracking-widest text-sm">
                <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center group-hover:border-secondary transition-colors">
                  <Play size={16} className="fill-current" />
                </div>
                Explore Rooms
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce text-white/50"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white/50 rounded-full"></div>
          </div>
        </motion.div>
      </section>

      {/* Features Section - Floating Cards */}
      <section className="relative z-30 -mt-24 pb-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="p-8 rounded-2xl bg-white/95 backdrop-blur-md shadow-card hover:shadow-2xl transition-all group text-center hover:-translate-y-2 border border-white/20"
              >
                <div className="w-16 h-16 mx-auto bg-primary/5 rounded-full flex items-center justify-center text-secondary mb-6 group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2 text-primary font-serif">{feature.title}</h3>
                <p className="text-muted text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About / Improvements */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/30 -skew-x-12 transform origin-top-right z-0"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2 relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Hotel Interior" className="w-full h-auto" />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent"></div>
              </div>
              <div className="absolute -bottom-10 -right-10 bg-white p-10 rounded-3xl shadow-xl max-w-xs hidden md:block border border-gray-100">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-5xl font-serif font-bold text-secondary">4.8</div>
                  <div className="text-sm text-muted">
                    <div className="flex text-secondary mb-1">★★★★★</div>
                    Based on 500+ Reviews
                  </div>
                </div>
                <p className="text-sm text-muted italic font-serif">"The best hospitality experience in Dhule. Truly world-class!"</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <span className="text-secondary font-bold tracking-widest uppercase text-sm mb-4 block">New & Improved</span>
              <h2 className="text-5xl md:text-6xl font-serif font-bold mb-8 text-primary leading-tight">Elevating Your <br /><span className="italic text-secondary">Experience</span></h2>
              <p className="text-muted text-lg mb-10 leading-relaxed">
                We have completely reimagined Hotel Chandradeep Regency to offer you a stay that exceeds expectations.
                From upgraded room amenities to enhanced staff training, every detail has been polished for your comfort.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                {['Renovated Interiors', 'Premium Bedding', 'Enhanced Hygiene', 'Gourmet Dining'].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                      <CheckCircle2 size={16} />
                    </div>
                    <span className="font-medium text-primary text-lg">{item}</span>
                  </div>
                ))}
              </div>

              <Link href="/about" className="text-primary font-bold border-b-2 border-secondary hover:text-secondary transition-colors pb-1 inline-block uppercase tracking-widest text-sm">
                Discover Our Story
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Rooms Preview - Lumea Style Cards */}
      <section className="py-32 bg-accent">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <span className="text-secondary font-bold tracking-widest uppercase text-sm">Accommodations</span>
            <h2 className="text-5xl md:text-6xl font-serif font-bold mt-4 mb-6 text-primary">Stay in Style</h2>
            <p className="text-muted max-w-2xl mx-auto text-lg">
              Choose from our thoughtfully designed rooms that offer the perfect retreat after a busy day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { title: 'Executive Twin', price: '2,500', img: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', flag: 'Popular' },
              { title: 'Luxury Suite', price: '4,500', img: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', flag: 'Premium' },
              { title: 'Standard Room', price: '1,500', img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', flag: 'Best Value' }
            ].map((room, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="group relative rounded-3xl overflow-hidden shadow-card hover:shadow-2xl transition-all duration-500 bg-white h-[500px] card-hover"
              >
                {/* Full Height Image Background */}
                <div className="absolute inset-0">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10 transition-opacity duration-500 group-hover:via-black/40" />
                  <img
                    src={room.img}
                    alt={room.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  />
                </div>

                {/* Flag */}
                <div className="absolute top-6 left-6 z-20 bg-secondary text-white text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-sm shadow-lg">
                  {room.flag}
                </div>

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 w-full p-8 z-20 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-3xl font-serif font-bold mb-2">{room.title}</h3>
                  <div className="flex items-end gap-2 mb-6">
                    <span className="text-2xl font-bold text-secondary">₹{room.price}</span>
                    <span className="text-sm opacity-80 mb-1">/ night</span>
                  </div>

                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    <Link href={`/booking?room=${room.title.toLowerCase().replace(' ', '-')}`} className="inline-block w-full py-4 text-center bg-white text-primary rounded-xl font-bold hover:bg-secondary hover:text-white transition-all uppercase tracking-wider text-sm">
                      Book Now
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-20 text-center">
            <Link href="/rooms" className="inline-flex items-center gap-3 text-primary font-bold hover:text-secondary transition-colors text-lg group uppercase tracking-widest text-sm border-b border-primary pb-1 hover:border-secondary">
              View All Accommodations <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary z-0">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary-light to-primary"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl md:text-7xl font-serif font-bold mb-8 text-white">Ready for an <br /><span className="text-secondary italic">Unforgettable</span> Stay?</h2>
            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
              Book directly through our website for the best rates and exclusive offers.
            </p>
            <Link href="/booking" className="bg-secondary hover:bg-white hover:text-primary text-white px-12 py-5 rounded-full font-bold text-lg transition-all shadow-glow hover:shadow-xl inline-block transform hover:-translate-y-1 uppercase tracking-widest text-sm">
              Check Availability
            </Link>
          </motion.div>
        </div>
      </section>

      <Notification />
    </div>
  );
}
