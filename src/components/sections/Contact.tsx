import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";

export function Contact() {
    return (
        <section id="contact" className="relative bg-[#030303] border-t border-white/5">
            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
                {/* Map Side */}
                <div className="relative w-full h-[400px] lg:h-full bg-zinc-900 overflow-hidden">
                    <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3822.097777664688!2d-96.7304086!3d16.5638996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85c73b0000000001%3A0x0!2sHeroica%20Cdad.%20de%20Ejutla%20de%20Crespo%2C%20Oax.!5e0!3m2!1sen!2smx!4v1620000000000!5m2!1sen!2smx" 
                        width="100%" 
                        height="100%" 
                        style={{ border: 0 }} 
                        allowFullScreen 
                        loading="lazy"
                        className="grayscale invert contrast-125 brightness-75"
                    />
                    <div className="absolute inset-0 pointer-events-none border-r border-white/5" />
                </div>

                {/* Info Side */}
                <div className="p-12 lg:p-24 flex flex-col justify-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl font-serif text-white mb-12">Contact Us</h2>
                        
                        <div className="space-y-8">
                            <div className="flex items-start gap-6">
                                <MapPin className="w-6 h-6 text-[#C6A87C] mt-1" />
                                <div>
                                    <h3 className="text-lg font-serif text-white mb-2">Office</h3>
                                    <p className="text-zinc-500 leading-relaxed">
                                        Heroica Cdad. de Ejutla de Crespo,<br />
                                        Oaxaca, México
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6">
                                <Phone className="w-6 h-6 text-[#C6A87C] mt-1" />
                                <div>
                                    <h3 className="text-lg font-serif text-white mb-2">Emergency</h3>
                                    <p className="text-zinc-500">+52 (555) 000-0000</p>
                                    <p className="text-zinc-600 text-sm mt-1">Available 24/7 for urgent matters.</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6">
                                <Mail className="w-6 h-6 text-[#C6A87C] mt-1" />
                                <div>
                                    <h3 className="text-lg font-serif text-white mb-2">Email</h3>
                                    <p className="text-zinc-500">defense@jmg-asociados.com</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}