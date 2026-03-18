import { motion } from "motion/react";
import { Link } from "react-router";
import { 
  ExternalLink, 
  Globe, 
  Network, 
  MoveDiagonal, 
  Lock, 
  SlidersHorizontal,
  ArrowRight 
} from "lucide-react";

export function WhyChooseUs() {
  const reasons = [
    {
      icon: <ExternalLink size={40} strokeWidth={1} />,
      title: "Regulatory Adherence",
      desc: "Fully aligned with CBB Rulebook Volume 5 (HC, FC, and BC Modules), ensuring absolute compliance and trust.",
      link: "/about"
    },
    {
      icon: <Globe size={40} strokeWidth={1} />,
      title: "Local Sovereignty",
      desc: "Operational headquarters in Manama, Bahrain, with a direct MLRO reporting line to the Board of Directors.",
      link: "/about"
    },
    {
      icon: <Network size={40} strokeWidth={1} />,
      title: "Proven Architecture",
      desc: "Built on high-concurrency, distributed payment systems developed in leading Asian technology hubs.",
      link: "/products/acquiring"
    },
    {
      icon: <MoveDiagonal size={40} strokeWidth={1} />,
      title: "High Performance",
      desc: "Capable of processing millions of transactions per second with 99.99% uptime and sub-second latency.",
      link: "/products/payout"
    },
    {
      icon: <Lock size={40} strokeWidth={1} />,
      title: "Future-Proof",
      desc: "Cloud-native infrastructure with strict logical data isolation for Bahraini and international merchant data.",
      link: "/products/risk-management"
    },
    {
      icon: <SlidersHorizontal size={40} strokeWidth={1} />,
      title: "Global Experience",
      desc: "20+ years of leadership experience and strong capabilities in cross-border clearing and high-risk industries.",
      link: "/products/crypto-payment"
    }
  ];

  return (
    <section className="py-24 px-6 lg:px-12 bg-[#F8F9FA]">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center flex flex-col items-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#0C182D] tracking-tight">
            Why businesses choose SeamlessT.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative"
            >
              <Link 
                to={reason.link}
                className="bg-white rounded-3xl border border-gray-100 p-8 md:p-10 flex flex-col group hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:border-[#94BF3D]/40 transition-all duration-300 min-h-[320px] h-full"
              >
                <div className="text-[#0C182D] group-hover:text-[#94BF3D] transition-colors duration-300 mb-8">
                  {reason.icon}
                </div>

                <h3 className="text-xl md:text-2xl font-bold text-[#0C182D] mb-4">
                  {reason.title}
                </h3>

                <p className="text-gray-600 text-[15px] leading-relaxed mb-10 flex-grow pr-4">
                  {reason.desc}
                </p>

                <div 
                  className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-[#0C182D] group-hover:bg-[#0C182D] group-hover:text-white group-hover:border-[#0C182D] transition-all duration-300 mt-auto"
                >
                  <div className="transition-transform duration-300 group-hover:-rotate-45">
                    <ArrowRight size={18} strokeWidth={1.5} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
