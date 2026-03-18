import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { motion } from "motion/react";
import { Target, Heart, Users, TrendingUp } from "lucide-react";

export function AboutUs() {
  const values = [
    {
      icon: <Target size={24} />,
      title: "Innovation First",
      description: "We constantly push boundaries to deliver cutting-edge solutions.",
      color: "#94BF3D"
    },
    {
      icon: <Heart size={24} />,
      title: "Customer Centric",
      description: "Your success is our success. We build lasting partnerships.",
      color: "#00A098"
    },
    {
      icon: <Users size={24} />,
      title: "Collaboration",
      description: "Working together to achieve exceptional results.",
      color: "#94BF3D"
    },
    {
      icon: <TrendingUp size={24} />,
      title: "Continuous Growth",
      description: "Always learning, improving, and staying ahead.",
      color: "#00A098"
    }
  ];

  const team = [
    { name: "Sarah Chen", role: "Chief Executive Officer", initials: "SC", color: "#94BF3D" },
    { name: "Michael Rodriguez", role: "Chief Technology Officer", initials: "MR", color: "#00A098" },
    { name: "Emily Johnson", role: "Chief Product Officer", initials: "EJ", color: "#94BF3D" },
    { name: "David Kim", role: "Chief Financial Officer", initials: "DK", color: "#00A098" }
  ];

  const stats = [
    { value: "500+", label: "Enterprise Clients" },
    { value: "$50B+", label: "Transactions Processed" },
    { value: "150+", label: "Team Members" },
    { value: "50+", label: "Countries Served" }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#94BF3D]/10 rounded-full mb-6">
              <div className="w-1.5 h-1.5 bg-[#94BF3D] rounded-full" />
              <span className="text-xs font-medium text-[#94BF3D]">Building the future of finance</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-[#0C182D] mb-6 leading-[1.1] tracking-tight">
              About SeamlessT
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              We're on a mission to democratize access to advanced financial technology 
              and empower businesses of all sizes to thrive in the digital economy.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-6 lg:px-12 bg-gray-50">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="text-4xl md:text-5xl font-bold text-[#0C182D] mb-2 group-hover:text-[#94BF3D] transition-colors">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-[#0C182D] mb-8">
                Our Story
              </h2>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p>
                  Founded in 2020, SeamlessT emerged from a simple observation: traditional financial infrastructure 
                  wasn't keeping pace with the digital transformation happening across industries. We saw businesses 
                  struggling with outdated systems, complex integrations, and regulatory challenges.
                </p>
                <p>
                  Our founders, a team of fintech veterans and technology innovators, came together to build something 
                  different. We envisioned a platform that would combine cutting-edge technology with regulatory 
                  compliance, delivering enterprise-grade financial solutions that any business could use.
                </p>
                <p>
                  Today, SeamlessT serves over 500 businesses across 50 countries, processing billions in transactions 
                  monthly. But we're just getting started. Our commitment to innovation and customer success drives 
                  everything we do.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-6 lg:px-12 bg-gray-50">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#0C182D] mb-4">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide our work and define our culture
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white border border-gray-100 rounded-lg p-8 hover:border-gray-200 hover:shadow-sm transition-all duration-200 group"
              >
                <div 
                  className="w-12 h-12 rounded flex items-center justify-center mb-6 transition-transform duration-200 group-hover:scale-110"
                  style={{ backgroundColor: `${value.color}15` }}
                >
                  <div style={{ color: value.color }}>
                    {value.icon}
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-[#0C182D] mb-3">
                  {value.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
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
              Leadership Team
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Meet the experts driving innovation at SeamlessT
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white border border-gray-100 rounded-lg p-8 text-center hover:border-gray-200 hover:shadow-sm transition-all duration-200 group"
              >
                <div 
                  className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold text-white transition-transform duration-200 group-hover:scale-110"
                  style={{ backgroundColor: member.color }}
                >
                  {member.initials}
                </div>
                <h3 className="font-semibold text-[#0C182D] mb-1">
                  {member.name}
                </h3>
                <p className="text-sm text-gray-600">
                  {member.role}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 lg:px-12 bg-gray-50">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white border border-gray-100 rounded-lg p-12 text-center"
          >
            <h2 className="text-3xl font-bold text-[#0C182D] mb-4">
              Join Our Journey
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              We're always looking for talented individuals to join our team. 
              Explore career opportunities at SeamlessT.
            </p>
            <button className="px-8 py-3.5 bg-[#0C182D] text-white text-sm font-medium rounded hover:bg-[#1C2C47] transition-all duration-200 hover:shadow-lg">
              View Open Positions
            </button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
