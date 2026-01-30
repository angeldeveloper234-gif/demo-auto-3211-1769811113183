import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export function Testimonials() {
    return (
        <section id="testimonials" className="py-32 bg-[#050505] text-white overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative order-2 lg:order-1"
                    >
                        <div className="relative aspect-[3/4] max-w-md mx-auto lg:mx-0">
                            <div className="absolute inset-0 border border-[#C6A87C]/30 translate-x-4 translate-y-4" />
                            <img 
                                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop" 
                                alt="Client Success" 
                                className="w-full h-full object-cover grayscale contrast-125"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                            <div className="absolute bottom-8 left-8">
                                <p className="text-[#C6A87C] font-serif italic text-lg">"Justice Prevails"</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Text Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="order-1 lg:order-2"
                    >
                        <Quote className="w-12 h-12 text-[#C6A87C] mb-8 opacity-50" />
                        <h2 className="text-3xl md:text-5xl font-serif leading-tight mb-8 text-zinc-100">
                            "In the darkest hour, they provided the clarity and defense we needed to secure freedom."
                        </h2>
                        <div className="flex items-center gap-4">
                            <div className="h-px w-12 bg-[#C6A87C]" />
                            <div>
                                <p className="font-bold text-white tracking-wide">Confidential Client</p>
                                <p className="text-zinc-500 text-sm">High-Profile Case, 2023</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}