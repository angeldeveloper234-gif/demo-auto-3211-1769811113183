import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookingModal } from "@/components/features/BookingModal";

export function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20 bg-[#030303] text-white">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop" 
                    alt="Law Office" 
                    className="w-full h-full object-cover opacity-20 grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#030303] via-[#030303]/90 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-transparent" />
            </div>

            <div className="container px-4 md:px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-8">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="mb-8"
                    >
                        {/* HTML Headline from Blueprint */}
                        <h1>
                            <span className="block text-white/40 italic text-4xl md:text-6xl mb-4 font-serif">Uncompromising</span> 
                            <span className="block text-white font-serif text-6xl md:text-9xl font-bold tracking-tighter leading-[0.9]">CRIMINAL</span> 
                            <span className="block text-[#C6A87C] ml-12 md:ml-32 font-serif text-6xl md:text-9xl font-bold tracking-tighter leading-[0.9]">DEFENSE</span>
                        </h1>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="flex flex-col sm:flex-row gap-6 items-start sm:items-center ml-2 md:ml-12"
                    >
                        <BookingModal 
                            trigger={
                                <Button size="lg" className="bg-[#C6A87C] text-black hover:bg-[#b09265] rounded-none px-8 py-6 text-lg tracking-wide">
                                    Emergency Defense
                                    <ArrowRight className="ml-2 w-5 h-5" />
                                </Button>
                            }
                        />
                        <div className="h-px w-12 bg-white/20 hidden sm:block" />
                        <p className="text-zinc-500 text-sm uppercase tracking-widest">
                            Est. JM&G | 24/7 Support
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute bottom-0 right-0 p-12 hidden md:block">
                <div className="w-64 h-px bg-gradient-to-r from-transparent to-[#C6A87C]" />
            </div>
        </section>
    );
}