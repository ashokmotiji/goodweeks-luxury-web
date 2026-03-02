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
    { label: "Cookie Policy", href: "/cookies" },
  ];

  const socialLinks = [
    { icon: <Facebook />, href: "#" },
    { icon: <Instagram />, href: "#" },
    { icon: <Twitter />, href: "#" },
    { icon: <Linkedin />, href: "#" },
  ];

  return (
    <footer className="relative text-white overflow-hidden">

      {/* ───────── Background Layers ───────── */}

      {/* Base black */}
      <div className="absolute inset-0 -z-20 bg-black" />

      {/* Premium radial glow */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_center,rgba(255,255,255,0.12),transparent_55%)]" />

      {/* Soft blur glow */}
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-white/10 blur-[120px] rounded-full -z-10" />

      {/* Subtle gradient fade */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#1a1a1a] via-[#0f0f0f] to-black" />

      {/* ───────── Content ───────── */}

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: true }}
        className="container mx-auto px-[150px] pt-[64px] pb-[80px]"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-center md:text-left">

          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <div className="mb-5">
              <Image
                src="/footerlogo.png"
                alt="Goodweeks Logo"
                width={140}
                height={40}
              />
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
            <h3 className="text-[15px] text-[#FFFFFF] font-semibold mb-5 tracking-wide">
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
            <h3 className="text-[15px] text-[#FFFFFF] font-semibold mb-5 tracking-wide">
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
            <h3 className="text-[15px] text-[#FFFFFF] font-semibold mb-5 tracking-wide">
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
          <p className="text-[13px] text-white/40">
            © 2026 LuxeStay. All rights reserved.
          </p>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
