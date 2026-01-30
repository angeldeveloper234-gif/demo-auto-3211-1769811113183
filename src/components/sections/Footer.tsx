import { motion } from "framer-motion";

export function Footer() {
    return (
        <footer className="bg-[#030303] text-white pt-24 pb-12 border-t border-white/5">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center text-center">
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-5xl md:text-8xl font-serif font-bold tracking-tighter text-zinc-900 mb-12 select-none"
                    >
                        JM&G ASOCIADOS
                    </motion.h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl border-t border-white/10 pt-12">
                        <div className="text-zinc-500 text-sm">
                            © {new Date().getFullYear()} JM&G Asociados.
                        </div>
                        <div className="flex justify-center gap-6 text-sm text-zinc-400">
                            <a href="#" className="hover:text-[#C6A87C] transition-colors">Privacy</a>
                            <a href="#" className="hover:text-[#C6A87C] transition-colors">Terms</a>
                            <a href="#" className="hover:text-[#C6A87C] transition-colors">Disclaimer</a>
                        </div>
                        <div className="text-zinc-500 text-sm md:text-right">
                            Defense. Strategy. Results.
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}