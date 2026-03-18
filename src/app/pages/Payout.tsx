import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { Send, Globe, TrendingUp } from "lucide-react";
import { motion } from "motion/react";

export function Payout() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <main className="pt-32 pb-20">
        <section className="px-6 lg:px-12 max-w-[1400px] mx-auto mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-[#0C182D] mb-6 tracking-tight">
              Global Payouts
            </h1>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              Automate and streamline your worldwide payouts. Send funds to sellers, freelancers, and employees effortlessly across borders.
            </p>
            <button className="px-8 py-3.5 bg-[#0C182D] text-white text-sm font-medium rounded hover:bg-[#1C2C47] transition-all duration-200 hover:shadow-lg">
              Contact Us
            </button>
          </motion.div>
        </section>

        <section className="px-6 lg:px-12 max-w-[1400px] mx-auto bg-gray-50 py-24 rounded-3xl">
          <div className="grid md:grid-cols-3 gap-12 px-6">
            <div>
              <div className="w-12 h-12 bg-[#00A098]/10 rounded-xl flex items-center justify-center mb-6 text-[#00A098]">
                <Globe size={24} />
              </div>
              <h3 className="text-xl font-bold text-[#0C182D] mb-4">Borderless Reach</h3>
              <p className="text-gray-600 leading-relaxed">Send funds to more than 100 countries and territories with our optimized global payout network.</p>
            </div>
            <div>
              <div className="w-12 h-12 bg-[#00A098]/10 rounded-xl flex items-center justify-center mb-6 text-[#00A098]">
                <Send size={24} />
              </div>
              <h3 className="text-xl font-bold text-[#0C182D] mb-4">Instant Settlement</h3>
              <p className="text-gray-600 leading-relaxed">Deliver real-time payouts via local payment rails to keep your vendors and users satisfied.</p>
            </div>
            <div>
              <div className="w-12 h-12 bg-[#00A098]/10 rounded-xl flex items-center justify-center mb-6 text-[#00A098]">
                <TrendingUp size={24} />
              </div>
              <h3 className="text-xl font-bold text-[#0C182D] mb-4">Scalable Operations</h3>
              <p className="text-gray-600 leading-relaxed">Automate reconciliation and compliance to free your finance team from tedious manual work.</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
