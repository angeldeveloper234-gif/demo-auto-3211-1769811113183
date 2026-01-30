import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookingModal } from "@/components/features/BookingModal";

const plans = [
    {
        name: "Consultation",
        price: "$150",
        features: [
            "Case Evaluation",
            "Legal Roadmap",
            "60 Minutes"
        ]
    },
    {
        name: "Defense",
        price: "Custom",
        highlight: true,
        features: [
            "Full Representation",
            "Investigation Team",
            "Court Appearances"
        ]
    },
    {
        name: "Retainer",
        price: "Monthly",
        features: [
            "24/7 Availability",
            "Priority Access",
            "Crisis Management"
        ]
    }
];

export function Pricing() {
    return (
        <section id="pricing" className="py-32 bg-[#030303] text-white relative">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-6xl font-serif text-white mb-4">Fee Structure</h2>
                    <p className="text-zinc-500 max-w-xl mx-auto">Transparent engagement models tailored to your legal needs.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {plans.map((plan, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className={`relative p-10 flex flex-col border transition-all duration-300 ${
                                plan.highlight 
                                    ? "bg-[#C6A87C]/10 border-[#C6A87C]/30" 
                                    : "bg-zinc-900/20 border-white/5 hover:border-white/10"
                            }`}
                        >
                            {plan.highlight && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#C6A87C] text-black text-xs font-bold px-4 py-1 uppercase tracking-widest">
                                    Recommended
                                </div>
                            )}

                            <h3 className="text-xl font-serif text-zinc-300 mb-2">{plan.name}</h3>
                            <div className="text-4xl font-serif font-bold mb-8 text-white">{plan.price}</div>

                            <ul className="space-y-4 mb-10 flex-1">
                                {plan.features.map((f, j) => (
                                    <li key={j} className="flex items-center gap-3 text-zinc-400 text-sm">
                                        <Check className={`w-4 h-4 ${plan.highlight ? "text-[#C6A87C]" : "text-zinc-600"}`} />
                                        {f}
                                    </li>
                                ))}
                            </ul>

                            <BookingModal 
                                trigger={
                                    <Button
                                        className={`w-full rounded-none py-6 ${
                                            plan.highlight 
                                                ? "bg-[#C6A87C] text-black hover:bg-[#b09265]" 
                                                : "bg-transparent border border-white/20 hover:bg-white/5 text-white"
                                        }`}
                                    >
                                        Inquire Now
                                    </Button>
                                }
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}