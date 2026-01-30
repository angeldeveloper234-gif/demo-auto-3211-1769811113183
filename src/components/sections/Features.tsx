import { motion } from "framer-motion";
import { Scale, FileText, Gavel } from "lucide-react";

const practices = [
    {
        id: "01",
        title: "Homicide & Assault",
        desc: "Rigorous defense for serious felonies. We dissect evidence to protect your life.",
        icon: Scale
    },
    {
        id: "02",
        title: "White Collar",
        desc: "Fraud, embezzlement, and corporate liability. Protecting reputation and assets.",
        icon: FileText
    },
    {
        id: "03",
        title: "Narco-Defense",
        desc: "Specialized strategy for federal crimes. Navigating complex jurisdictional challenges.",
        icon: Gavel
    }
];

export function Features() {
    return (
        <section id="features" className="py-32 bg-[#030303] text-white relative">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 border-b border-white/10 pb-8">
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-serif text-[#C6A87C]"
                    >
                        Practice Areas
                    </motion.h2>
                    <p className="text-zinc-500 uppercase tracking-widest text-sm mt-4 md:mt-0">
                        Specialized Legal Counsel
                    </p>
                </div>

                <div className="flex flex-col">
                    {practices.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative border-b border-white/5 py-12 hover:bg-white/5 transition-colors duration-500 px-4"
                        >
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <div className="flex items-baseline gap-8">
                                    <span className="text-zinc-600 font-serif text-xl">{item.id}</span>
                                    <h3 className="text-3xl md:text-5xl font-serif text-zinc-300 group-hover:text-white transition-colors">
                                        {item.title}
                                    </h3>
                                </div>
                                <p className="text-zinc-500 max-w-md leading-relaxed group-hover:text-zinc-300 transition-colors">
                                    {item.desc}
                                </p>
                            </div>
                            
                            {/* Hover Accent */}
                            <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#C6A87C] group-hover:w-full transition-all duration-700 ease-out" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}