import { Link } from "react-router";
import { Linkedin, Twitter } from "lucide-react";
import SeamlessTLogo from "../../imports/SeamlessTLogo";

export function Footer() {
  return (
    <footer className="bg-[#0C182D] border-t border-[#1C2C47]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="h-10 mb-8 flex justify-start opacity-90">
              <SeamlessTLogo textColor="#FFFFFF" />
            </div>
            <p className="text-[15px] text-gray-400 mb-8 max-w-xs leading-relaxed">
              Next-generation financial infrastructure for modern businesses. Empowering global merchants with secure and scalable solutions.
            </p>
            <div className="flex items-center gap-4">
              <a 
                href="#" 
                className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:border-[#00A098] hover:text-[#00A098] hover:bg-[#00A098]/10 transition-all duration-300"
              >
                <Twitter size={18} />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:border-[#00A098] hover:text-[#00A098] hover:bg-[#00A098]/10 transition-all duration-300"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-6 uppercase tracking-wider">
              Products
            </h4>
            <ul className="space-y-4">
              <li>
                <Link to="/products/acquiring" className="text-[15px] text-gray-400 hover:text-white transition-colors">
                  Acquiring
                </Link>
              </li>
              <li>
                <Link to="/products/payout" className="text-[15px] text-gray-400 hover:text-white transition-colors">
                  Payout
                </Link>
              </li>
              <li>
                <Link to="/products/risk-management" className="text-[15px] text-gray-400 hover:text-white transition-colors">
                  Risk Management
                </Link>
              </li>
              <li>
                <Link to="/products/crypto-payment" className="text-[15px] text-gray-400 hover:text-white transition-colors">
                  Crypto Payment
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-6 uppercase tracking-wider">
              Resources
            </h4>
            <ul className="space-y-4">
              <li>
                <a href="#" className="text-[15px] text-gray-400 hover:text-white transition-colors">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="text-[15px] text-gray-400 hover:text-white transition-colors">
                  API Reference
                </a>
              </li>
              <li>
                <a href="#" className="text-[15px] text-gray-400 hover:text-white transition-colors">
                  Developer Portal
                </a>
              </li>
              <li>
                <Link to="/support/help-center" className="text-[15px] text-gray-400 hover:text-white transition-colors">
                  Help Center
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-6 uppercase tracking-wider">
              Legal
            </h4>
            <ul className="space-y-4">
              <li>
                <a href="#" className="text-[15px] text-gray-400 hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-[15px] text-gray-400 hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-[15px] text-gray-400 hover:text-white transition-colors">
                  Cookie Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-[15px] text-gray-400 hover:text-white transition-colors">
                  Licenses
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-6 uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-4">
              <li>
                <Link to="/about" className="text-[15px] text-gray-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <a href="#" className="text-[15px] text-gray-400 hover:text-white transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-[15px] text-gray-400 hover:text-white transition-colors">
                  News & Press
                </a>
              </li>
              <li>
                <Link to="/support/complaints" className="text-[15px] text-gray-400 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#1C2C47] pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[13px] text-gray-500">
              © 2026 SeamlessT. All rights reserved.
            </p>
            <div className="flex items-center gap-8">
              <a href="#" className="text-[13px] text-gray-500 hover:text-white transition-colors">
                Terms
              </a>
              <a href="#" className="text-[13px] text-gray-500 hover:text-white transition-colors">
                Privacy
              </a>
              <a href="#" className="text-[13px] text-gray-500 hover:text-white transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}