import { Link } from "react-router";
import { 
  Menu, 
  X, 
  ChevronDown, 
  CreditCard, 
  Send, 
  ShieldAlert, 
  Bitcoin,
  MessageSquare,
  LifeBuoy
} from "lucide-react";
import { useState } from "react";

import SeamlessTLogo from "../../imports/SeamlessTLogo";

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const productsItems = [
    {
      title: "Acquiring",
      desc: "Accept payments globally with ease.",
      icon: <CreditCard size={24} strokeWidth={1.5} />,
      link: "/products/acquiring"
    },
    {
      title: "Payout",
      desc: "Send funds to businesses and individuals.",
      icon: <Send size={24} strokeWidth={1.5} />,
      link: "/products/payout"
    },
    {
      title: "Risk Management",
      desc: "Protect your business from fraud.",
      icon: <ShieldAlert size={24} strokeWidth={1.5} />,
      link: "/products/risk-management"
    },
    {
      title: "Crypto Payment",
      desc: "Seamlessly process digital assets.",
      icon: <Bitcoin size={24} strokeWidth={1.5} />,
      link: "/products/crypto-payment"
    }
  ];

  const supportItems = [
    {
      title: "Complaints",
      desc: "Submit feedback and suggestions.",
      icon: <MessageSquare size={24} strokeWidth={1.5} />,
      link: "/support/complaints"
    },
    {
      title: "Help Center",
      desc: "Find answers and resources quickly.",
      icon: <LifeBuoy size={24} strokeWidth={1.5} />,
      link: "/support/help-center"
    }
  ];

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center group shrink-0 lg:-ml-1">
            <div className="h-[28px] md:h-[35px] flex items-center translate-x-1 lg:translate-x-2">
              <SeamlessTLogo />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <Link 
              to="/" 
              className="text-sm font-medium text-gray-600 hover:text-[#0C182D] transition-colors duration-200"
            >
              Home
            </Link>

            {/* Products Dropdown */}
            <div className="relative group py-8">
              <button className="flex items-center gap-1 text-sm font-medium text-gray-600 group-hover:text-[#0C182D] transition-colors duration-200">
                Products
                <ChevronDown size={16} className="text-gray-400 group-hover:text-[#0C182D] transition-transform duration-200 group-hover:-rotate-180" />
              </button>
              
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 w-[600px]">
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-4">
                  <div className="grid grid-cols-2 gap-2">
                    {productsItems.map((item, idx) => (
                      <Link 
                        key={idx}
                        to={item.link} 
                        className="flex items-start gap-4 p-4 rounded-xl group/item hover:bg-[#F2FAF9] transition-colors"
                      >
                        <div className="text-[#0C182D] group-hover/item:text-[#00A098] transition-colors mt-0.5">
                          {item.icon}
                        </div>
                        <div>
                          <h4 className="text-[15px] font-semibold text-[#0C182D] group-hover/item:text-[#00A098] transition-colors mb-1">
                            {item.title}
                          </h4>
                          <p className="text-[13px] text-gray-500">
                            {item.desc}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Support Dropdown */}
            <div className="relative group py-8">
              <button className="flex items-center gap-1 text-sm font-medium text-gray-600 group-hover:text-[#0C182D] transition-colors duration-200">
                Support
                <ChevronDown size={16} className="text-gray-400 group-hover:text-[#0C182D] transition-transform duration-200 group-hover:-rotate-180" />
              </button>
              
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 w-[300px]">
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-4">
                  <div className="flex flex-col gap-2">
                    {supportItems.map((item, idx) => (
                      <Link 
                        key={idx}
                        to={item.link} 
                        className="flex items-start gap-4 p-4 rounded-xl group/item hover:bg-[#F2FAF9] transition-colors"
                      >
                        <div className="text-[#0C182D] group-hover/item:text-[#00A098] transition-colors mt-0.5">
                          {item.icon}
                        </div>
                        <div>
                          <h4 className="text-[15px] font-semibold text-[#0C182D] group-hover/item:text-[#00A098] transition-colors mb-1">
                            {item.title}
                          </h4>
                          <p className="text-[13px] text-gray-500">
                            {item.desc}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <Link 
              to="/about" 
              className="text-sm font-medium text-gray-600 hover:text-[#0C182D] transition-colors duration-200"
            >
              About
            </Link>
            
            <button className="px-6 py-2.5 bg-[#0C182D] text-white text-sm font-medium rounded hover:bg-[#1C2C47] transition-all duration-200 hover:shadow-md ml-2">
              Contact Us
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden text-[#0C182D]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-6 border-t border-gray-100 h-[calc(100vh-80px)] overflow-y-auto pb-20">
            <div className="flex flex-col gap-6">
              <Link 
                to="/" 
                className="text-base font-medium text-[#0C182D] hover:text-[#00A098] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              
              <div className="flex flex-col gap-3">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Products</span>
                {productsItems.map((item, idx) => (
                  <Link 
                    key={idx}
                    to={item.link} 
                    className="flex items-center gap-3 py-2 text-[#0C182D] hover:text-[#00A098] transition-colors group/mob" 
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <div className="text-[#0C182D] group-hover/mob:text-[#00A098] transition-colors">
                      {item.icon}
                    </div>
                    <span className="font-medium">{item.title}</span>
                  </Link>
                ))}
              </div>

              <div className="flex flex-col gap-3">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Support</span>
                {supportItems.map((item, idx) => (
                  <Link 
                    key={idx}
                    to={item.link} 
                    className="flex items-center gap-3 py-2 text-[#0C182D] hover:text-[#00A098] transition-colors group/mob" 
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <div className="text-[#0C182D] group-hover/mob:text-[#00A098] transition-colors">
                      {item.icon}
                    </div>
                    <span className="font-medium">{item.title}</span>
                  </Link>
                ))}
              </div>

              <Link 
                to="/about" 
                className="text-base font-medium text-[#0C182D] hover:text-[#00A098] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <button className="px-6 py-3.5 mt-4 bg-[#0C182D] text-white text-base font-medium rounded hover:bg-[#1C2C47] transition-all w-full">
                Contact Us
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
