import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { ComplianceVisualization } from "../components/ComplianceVisualization";
import { GlobalCoverage } from "../components/GlobalCoverage";
import { TechnicalArchitecture } from "../components/TechnicalArchitecture";
import { DataVisualization } from "../components/DataVisualization";
import { PartnerLogos } from "../components/PartnerLogos";
import { CertificationBadges } from "../components/CertificationBadges";
import { FAQ } from "../components/FAQ";
import { WhyChooseUs } from "../components/WhyChooseUs";
import Grainient from "../components/Grainient";
import { motion } from "motion/react";
import { 
  ArrowRight, 
  Shield, 
  Zap, 
  Globe,
  CheckCircle,
  Lock,
  TrendingUp,
  Users
} from "lucide-react";
import { useState } from "react";

export function Home() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Email submitted:", email);
    setEmail("");
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF]">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-[140px] pb-32 px-6 lg:px-12 overflow-hidden bg-[#FFFFFF] min-h-[90vh] flex flex-col justify-center">
        <div className="absolute inset-0 z-0 opacity-80">
          <Grainient
            color1="#d0fbfa"
            color2="#b0f791"
            color3="#73ddd6"
            timeSpeed={3.25}
            colorBalance={0}
            warpStrength={1}
            warpFrequency={5}
            warpSpeed={2}
            warpAmplitude={50}
            blendAngle={0}
            blendSoftness={0.05}
            rotationAmount={500}
            noiseScale={2}
            grainAmount={0.1}
            grainScale={2}
            grainAnimated={false}
            contrast={1.5}
            gamma={1}
            saturation={1}
            centerX={0}
            centerY={0}
            zoom={0.9}
          />
        </div>
        
        <div className="relative z-10 max-w-[1400px] mx-auto w-full">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#94BF3D]/10 rounded-full mb-8 backdrop-blur-sm">
                <div className="w-1.5 h-1.5 bg-[#94BF3D] rounded-full" />
                <span className="text-xs font-medium text-[#94BF3D]">Enterprise-grade infrastructure</span>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#0C182D] mb-8 leading-[1.1] tracking-tight">From Bahrain To Global<br/>From Global To Bahrain</h1>

              <p className="text-xl text-gray-700 mb-12 max-w-2xl mx-auto leading-relaxed">Empowering Global Merchants with innovative card issuing solutions built on local expertise, Asian technology, and global experience</p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-3.5 bg-[#0C182D] text-white text-sm font-medium rounded hover:bg-[#1C2C47] transition-all duration-200 hover:shadow-lg flex items-center justify-center gap-2 group">
                  Contact Us
                  <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <WhyChooseUs />

      {/* Licenses & Compliance Section */}
      <section className="py-20 px-6 lg:px-12 bg-gray-50 border-y border-gray-100">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#0C182D] mb-4">
              Licenses & Regulatory Compliance
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We operate under strict regulatory frameworks to ensure the highest level of security, transparency, and trust for our global merchants.
            </p>
          </motion.div>

          <div className="mb-16">
            <CertificationBadges />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            <ComplianceVisualization />
            <GlobalCoverage />
            <TechnicalArchitecture />
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-20 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#0C182D] mb-4">
              Comprehensive solutions
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Everything you need to build and scale global financial operations
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              {
                icon: <Zap size={24} />,
                title: "Payment Processing",
                description: "Accept payments globally with instant settlement and competitive rates",
                color: "#94BF3D"
              },
              {
                icon: <Shield size={24} />,
                title: "Risk Management",
                description: "Advanced fraud detection and real-time transaction monitoring",
                color: "#00A098"
              },
              {
                icon: <Globe size={24} />,
                title: "Global Coverage",
                description: "Operate in 150+ countries with local payment methods",
                color: "#94BF3D"
              },
              {
                icon: <Lock size={24} />,
                title: "Compliance Tools",
                description: "Automated KYC/AML and regulatory reporting",
                color: "#00A098"
              }
            ].map((solution, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white border border-gray-100 rounded-lg p-8 hover:border-gray-200 hover:shadow-lg transition-all duration-200 group"
              >
                <div 
                  className="w-12 h-12 rounded flex items-center justify-center mb-6 transition-transform duration-200 group-hover:scale-110"
                  style={{ backgroundColor: `${solution.color}15` }}
                >
                  <div style={{ color: solution.color }}>
                    {solution.icon}
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-[#0C182D] mb-3">{solution.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{solution.description}</p>
              </motion.div>
            ))}
          </div>

          <DataVisualization />
        </div>
      </section>

      {/* Partners Section */}
      <section className="px-6 lg:px-12 bg-white">
        <div className="max-w-[1400px] mx-auto">
          <PartnerLogos />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#0C182D] mb-4">
              Frequently asked questions
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Find answers to common questions about our platform
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <FAQ />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-2xl overflow-hidden shadow-2xl"
          >
            {/* Animated Flowing Gradient Background */}
            <motion.div
              animate={{ 
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] 
              }}
              transition={{ 
                duration: 15, 
                ease: "linear", 
                repeat: Infinity 
              }}
              style={{ backgroundSize: "200% 200%" }}
              className="absolute inset-0 bg-gradient-to-r from-[#94BF3D] via-[#00A098] to-[#94BF3D] z-0"
            />
            
            {/* Subtle glass overlay for premium feel */}
            <div className="absolute inset-0 bg-black/5 z-0" />

            <div className="relative z-10 p-12 md:p-16 text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
                Ready to transform your global payments?
              </h2>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                Join hundreds of companies using SeamlessT to power their global financial operations
              </p>
              
              <form onSubmit={handleSubmit} className="max-w-md mx-auto mb-6">
                <div className="flex gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-3 rounded bg-white/95 backdrop-blur-sm text-[#0C182D] placeholder-gray-500 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm transition-all"
                    required
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#0C182D] text-white text-sm font-medium rounded hover:bg-[#00A098] transition-colors duration-300 shadow-lg"
                  >
                    Contact Us
                  </button>
                </div>
              </form>

              <p className="text-[13px] text-white/70 font-medium">
                No credit card required · Speak to our experts directly
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}