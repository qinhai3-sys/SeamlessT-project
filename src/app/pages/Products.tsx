import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { motion } from "motion/react";
import { 
  CreditCard, 
  Smartphone, 
  Globe, 
  BarChart3,
  Users,
  ShieldCheck,
  Zap,
  Lock,
  ArrowRight,
  CheckCircle
} from "lucide-react";

export function Products() {
  const products = [
    {
      icon: <CreditCard size={28} />,
      title: "Payment Processing",
      description: "Accept payments globally with our secure and efficient payment processing infrastructure.",
      features: ["Multi-currency support", "Instant settlements", "AI fraud detection", "PCI DSS compliant"],
      color: "#94BF3D"
    },
    {
      icon: <Smartphone size={28} />,
      title: "Mobile Banking",
      description: "Full-featured mobile banking platform with seamless user experience.",
      features: ["iOS & Android apps", "Biometric authentication", "Real-time notifications", "Offline mode"],
      color: "#00A098"
    },
    {
      icon: <Globe size={28} />,
      title: "Cross-Border Payments",
      description: "Send and receive international payments with competitive rates and fast processing.",
      features: ["150+ countries", "Real-time FX rates", "Compliance included", "Low fees"],
      color: "#94BF3D"
    },
    {
      icon: <BarChart3 size={28} />,
      title: "Analytics & Reporting",
      description: "Advanced analytics and customizable reporting tools for better decision making.",
      features: ["Real-time dashboards", "Custom reports", "Data export", "API access"],
      color: "#00A098"
    },
    {
      icon: <Users size={28} />,
      title: "Customer Management",
      description: "Comprehensive CRM designed specifically for financial services.",
      features: ["360° customer view", "Lifecycle management", "Automated workflows", "Integration ready"],
      color: "#94BF3D"
    },
    {
      icon: <ShieldCheck size={28} />,
      title: "Risk & Compliance",
      description: "Automated risk assessment and compliance monitoring tools.",
      features: ["AML screening", "Transaction monitoring", "Regulatory reporting", "Audit trails"],
      color: "#00A098"
    }
  ];

  const features = [
    { icon: <Zap size={20} />, title: "Lightning Fast", description: "Sub-second transaction processing" },
    { icon: <Lock size={20} />, title: "Secure by Default", description: "Bank-grade encryption" },
    { icon: <Globe size={20} />, title: "Global Ready", description: "150+ countries supported" },
    { icon: <BarChart3 size={20} />, title: "Scalable", description: "Handle millions of transactions" }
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
            <h1 className="text-5xl md:text-6xl font-bold text-[#0C182D] mb-6 leading-[1.1] tracking-tight">
              Products built for scale
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Comprehensive financial solutions designed for modern businesses. 
              Choose individual products or integrate our complete platform.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 px-6 lg:px-12 bg-gray-50">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white border border-gray-100 rounded-lg p-8 hover:border-gray-200 hover:shadow-lg transition-all duration-200 group"
              >
                <div 
                  className="w-14 h-14 rounded flex items-center justify-center mb-6 transition-transform duration-200 group-hover:scale-110"
                  style={{ backgroundColor: `${product.color}15` }}
                >
                  <div style={{ color: product.color }}>
                    {product.icon}
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold text-[#0C182D] mb-3">
                  {product.title}
                </h3>
                
                <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                  {product.description}
                </p>
                
                <ul className="space-y-2.5 mb-6">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs text-gray-700">
                      <CheckCircle size={14} className="flex-shrink-0" style={{ color: product.color }} />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <button className="w-full py-2.5 bg-[#0C182D] border border-[#0C182D] text-white text-sm font-medium rounded hover:bg-[#1C2C47] hover:border-[#1C2C47] hover:shadow-md transition-all group/btn flex items-center justify-center gap-2">
                  Learn More 
                  <ArrowRight size={14} className="group-hover/btn:translate-x-0.5 transition-transform" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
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
              Why choose our products?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Built with security, scalability, and user experience at the core
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white border border-gray-100 rounded-lg p-6 hover:border-gray-200 hover:shadow-sm transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded bg-[#94BF3D]/10 flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-110">
                  <div className="text-[#94BF3D]">
                    {feature.icon}
                  </div>
                </div>
                <h4 className="text-sm font-semibold text-[#0C182D] mb-2">
                  {feature.title}
                </h4>
                <p className="text-xs text-gray-600">
                  {feature.description}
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
              Ready to transform your global payments?
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Contact our team to discuss which products are right for your business.
            </p>
            <button className="px-8 py-3.5 bg-[#0C182D] text-white text-sm font-medium rounded hover:bg-[#1C2C47] transition-all duration-200 hover:shadow-lg">
              Contact Us
            </button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
