"use client";
import BackgroundRippleEffect from "@/components/ui/background-ripple-effect";
import { motion } from "framer-motion";
import { EncryptedText } from "@/components/ui/encrypted-text";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0F0D0D]">
      <BackgroundRippleEffect />
      
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-5xl md:text-7xl font-bold text-white mb-6"
        >
          <EncryptedText
            text="Welcome to Our Platform"
            className="inline-block"
            revealDelayMs={40}
            encryptedClassName="text-[#2EC4D4]"
            revealedClassName="text-[#FFFFFF]"
          />
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl md:text-2xl text-[#FFFFFF]/70 mb-12"
        >
          <EncryptedText
            text="Building amazing experiences with modern design"
            className="inline-block"
            revealDelayMs={25}
            encryptedClassName="text-[#2EC4D4]/50"
            revealedClassName="text-[#FFFFFF]/70"
          />
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <button className="px-8 py-4 rounded-full bg-[#2EC4D4] text-[#0F0D0D] text-sm font-bold cursor-pointer transition duration-200 hover:scale-[1.05] shadow-[0_0_20px_rgba(46,196,212,0.4)] hover:shadow-[0_0_36px_rgba(46,196,212,0.6)]">
            Get Started
          </button>
        </motion.div>
      </div>
    </section>
  );
}
