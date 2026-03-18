import { motion } from "motion/react";

export function PartnerLogos() {
  const partners = [
    {
      name: "Stripe",
      logo: (
        <svg viewBox="0 0 60 25" className="h-6 w-auto fill-current" xmlns="http://www.w3.org/2000/svg">
          <path d="M29.17 10.96c0-2.16-1.58-3.23-3.95-3.23-2.91 0-5.07 1.62-5.07 4.54 0 2.92 2.37 3.5 4.33 3.96 1.7.38 2.29.67 2.29 1.46 0 .96-1.04 1.54-2.58 1.54-2.2 0-3.66-.75-4.41-1.25v3.42c.87.58 2.5 1.04 4.58 1.04 3.08 0 5.25-1.5 5.25-4.54 0-2.83-2.21-3.54-4.33-3.96-1.54-.33-2.29-.71-2.29-1.42 0-.83.92-1.42 2.37-1.42 1.83 0 2.91.54 3.58.96v-3.21a9.23 9.23 0 00-4.04-.9zM15.41 11v11.12h-2.58V11h2.58zm-1.29-6.33a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM46.7 10.66c-2.75 0-4.79 2.13-4.79 5.8 0 3.5 1.83 5.79 4.83 5.79 2.04 0 3.37-.58 4.12-1.12v-3.17c-.83.67-1.83.96-2.91.96-1.42 0-2.29-.63-2.5-1.88h5.66v-1.04c0-3.08-1.58-5.34-4.41-5.34zm-2.2 4.17c.25-1.25 1.04-1.92 2.12-1.92 1.13 0 1.92.67 2.04 1.92h-4.16zM58.32 10.66c-2.75 0-4.79 2.13-4.79 5.8 0 3.5 1.83 5.79 4.83 5.79 2.04 0 3.37-.58 4.12-1.12v-3.17c-.83.67-1.83.96-2.91.96-1.42 0-2.29-.63-2.5-1.88h5.66v-1.04c0-3.08-1.58-5.34-4.41-5.34zm-2.21 4.17c.25-1.25 1.04-1.92 2.12-1.92 1.13 0 1.92.67 2.04 1.92h-4.16zM11.04 11V7.79H8.46v3.2H6.08v2.21h2.38v5.17c0 2.21 1.04 3.75 3.37 3.75 1.25 0 2.04-.33 2.5-.58v-3.04a3.17 3.17 0 01-1.37.29c-1 0-1.42-.42-1.42-1.63v-3.96h2.83V11h-2.83zM37.54 10.66c-1.33 0-2.5.54-3.12 1.17V11h-2.5v15.62h2.58v-6.91a4.26 4.26 0 003.04 1.29c2.62 0 4.66-2.04 4.66-5.17 0-3.21-1.96-5.17-4.66-5.17zm-1.08 8c-1.63 0-2.71-1.25-2.71-3.25 0-1.83 1.08-3.08 2.71-3.08 1.67 0 2.75 1.25 2.75 3.08 0 1.96-1.08 3.25-2.75 3.25z"/>
        </svg>
      )
    },
    {
      name: "Visa",
      logo: (
        <svg viewBox="0 0 60 20" className="h-5 w-auto fill-current" xmlns="http://www.w3.org/2000/svg">
          <path d="M26.2 0l-3.3 19.3h-5.2L21.3 0h4.9zm19.6 0h-4c-1 0-1.8.3-2.3 1.2l-6.8 18h5.5s.9-2.5 1.1-3.1h6.6c.1.7.6 3.1.6 3.1h4.9L45.8 0zm-3 5.3l1.5 7.1h-4.3l2.8-7.1zM18.1 0h-5c-.9 0-1.7.3-2.1 1.1L.1 19.3h5.4L6.6 16h6.6l.6 3.3h5.1L18.1 0zm-10 11.6l2.1-5.7 1.2 5.7H8.1zM59.9 0h-5.3L52 19.3h5.3L59.9 0z"/>
        </svg>
      )
    },
    {
      name: "Mastercard",
      logo: (
        <svg viewBox="0 0 40 25" className="h-6 w-auto" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12.5" cy="12.5" r="12.5" fill="#eb001b" />
          <circle cx="27.5" cy="12.5" r="12.5" fill="#f79e1b" />
          <path d="M20 12.5c0-3.3 1.3-6.3 3.4-8.5-2.1-2.2-5.1-3.5-8.4-3.5C8.4.5 3.1 5.9 3.1 12.5S8.4 24.5 15 24.5c3.3 0 6.3-1.3 8.4-3.5-2.1-2.2-3.4-5.2-3.4-8.5z" fill="#ff5f00" />
        </svg>
      )
    },
    {
      name: "Checkout.com",
      logo: (
        <svg viewBox="0 0 120 20" className="h-4 w-auto fill-current" xmlns="http://www.w3.org/2000/svg">
          <text x="0" y="16" fontFamily="sans-serif" fontWeight="bold" fontSize="18" letterSpacing="-0.5">checkout.com</text>
        </svg>
      )
    },
    {
      name: "Plaid",
      logo: (
        <svg viewBox="0 0 60 20" className="h-5 w-auto fill-current" xmlns="http://www.w3.org/2000/svg">
          <text x="0" y="16" fontFamily="sans-serif" fontWeight="900" fontSize="20" letterSpacing="-0.5">PLAID</text>
        </svg>
      )
    },
    {
      name: "Coinbase",
      logo: (
        <svg viewBox="0 0 100 20" className="h-5 w-auto fill-current" xmlns="http://www.w3.org/2000/svg">
          <text x="0" y="16" fontFamily="sans-serif" fontWeight="bold" fontSize="18" letterSpacing="-0.5">coinbase</text>
        </svg>
      )
    }
  ];

  return (
    <div className="py-12 border-y border-gray-100 bg-white">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-[#0C182D] tracking-tight mb-3">
          Trusted by Industry Leaders
        </h2>
        <p className="text-[15px] text-gray-500 font-medium">
          Powering the next generation of global finance
        </p>
      </div>

      <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 px-8">
        {partners.map((partner, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="flex items-center justify-center opacity-40 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-300 cursor-pointer text-[#0C182D]"
          >
            {partner.logo}
          </motion.div>
        ))}
      </div>
    </div>
  );
}