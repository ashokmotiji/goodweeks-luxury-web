"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react"

const Footer = () => {
  const companyLinks = [
    { label: "About Us", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Press", href: "/press" },
  ];

  const supportLinks = [
    { label: "Help Center", href: "/help" },
    { label: "Contact Us", href: "/contact" },
    { label: "FAQ", href: "/faq" },
  ];

  const legalLinks = [
    { label: "Terms of Service", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Cookie Policy", href: "/cookie" },
  ];

  const socialLinks = [
    { icon: <Facebook />, href: "#" },
    { icon: <Instagram />, href: "#" },
    { icon: <Twitter />, href: "#" },
    { icon: <Linkedin />, href: "#" },
  ];

  return (
    <footer className="text-white overflow-hidden bg-gradient-to-b from-[rgb(76,76,76)] via-[rgb(28,28,28)] to-[rgb(10,10,10)]">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: true }}
        className="container px-[150px] pt-[64px] pb-[80px]"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-center md:text-left">

          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <div className="mb-4">
              <Link href="/" className="flex items-center gap-2 group">
                <img
                  src="/svg/footer-logo.svg"
                  alt="Goodweek Logo"
                  className="w-43 h-10 hover:opacity-80 transition-opacity"
                />
              </Link>
            </div>

            <p className="text-sm text-white/55 leading-relaxed max-w-xs mb-6">
              Your trusted partner for premium travel experiences.
              Book luxury hotels and flights seamlessly.
            </p>

            <div className="flex gap-3">
              {socialLinks.map((item, i) => (
                <div
                  key={i}
                  className="
                    w-9 h-9 rounded-full 
                    bg-white/10 
                    backdrop-blur-md 
                    border border-white/10
                    flex items-center justify-center
                    text-white/70
                    hover:bg-white/20 hover:text-white
                    transition-all duration-300
                    cursor-pointer
                  "
                >
                  {item.icon}
                </div>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-[15px] leading-[19px] text-[#FFFFFF] font-semibold mb-4 tracking-wide">
              Company
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/55 hover:text-white transition duration-300 hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-[15px] leading-[19px] text-[#FFFFFF] font-semibold mb-4 tracking-wide">
              Support
            </h3>
            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/55 hover:text-white transition duration-300 hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-[15px] leading-[19px] text-[#FFFFFF] font-semibold mb-4 tracking-wide">
              Legal
            </h3>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/55 hover:text-white transition duration-300 hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-12 border-t border-white/10" />

        {/* Bottom */}
        <div className="text-center pt-6">
          <p className="text-[13px] leading-[17px] text-white/40">
            © 2026 LuxeStay. All rights reserved.
          </p>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
