import Link from 'next/link';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, ArrowRight } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-primary text-white pt-20 pb-10 border-t border-white/10">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="space-y-6">
                        <h3 className="text-3xl font-serif font-bold">
                            Chandradeep <span className="text-secondary">Regency</span>
                        </h3>
                        <p className="text-gray-400 leading-relaxed">
                            Experience luxury and comfort in the heart of Dhule. Perfect for stays, weddings, and corporate events.
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Instagram, Twitter].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-secondary hover:text-white transition-all duration-300">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-8 text-secondary">Quick Links</h4>
                        <ul className="space-y-4">
                            {['About Us', 'Our Rooms', 'Banquet & Events', 'Gallery', 'Contact Us'].map((item) => (
                                <li key={item}>
                                    <Link href={`/${item.toLowerCase().replace(' & ', '-').replace(' ', '-')}`} className="text-gray-400 hover:text-white hover:pl-2 transition-all flex items-center gap-2 group">
                                        <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-secondary" />
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-bold mb-8 text-secondary">Contact Us</h4>
                        <ul className="space-y-6">
                            <li className="flex items-start gap-4 text-gray-400 group">
                                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-secondary group-hover:text-white transition-colors">
                                    <MapPin size={18} />
                                </div>
                                <span className="mt-2">Near Datta Mandir, Deopur,<br />Dhule, Maharashtra 424002</span>
                            </li>
                            <li className="flex items-center gap-4 text-gray-400 group">
                                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-secondary group-hover:text-white transition-colors">
                                    <Phone size={18} />
                                </div>
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="flex items-center gap-4 text-gray-400 group">
                                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-secondary group-hover:text-white transition-colors">
                                    <Mail size={18} />
                                </div>
                                <span>info@hotelchandradeep.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Map */}
                    <div>
                        <h4 className="text-lg font-bold mb-8 text-secondary">Location</h4>
                        <div className="bg-white/5 p-2 rounded-2xl">
                            <div className="bg-gray-800 h-48 rounded-xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3725.9696884699!2d74.774!3d20.904!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdec5f2c4f4f4f4%3A0x4f4f4f4f4f4f4f4f!2sHotel%20Chandradeep%20Regency!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                ></iframe>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} Hotel Chandradeep Regency. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
