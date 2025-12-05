"use client";
import  BackgroundRippleEffect  from "@/components/ui/background-ripple-effect";
import { motion, useInView } from "framer-motion";
import { EncryptedText } from "@/components/ui/encrypted-text";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <BackgroundRippleEffect />
      
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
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
            encryptedClassName="text-cyan-500"
            revealedClassName="text-white"
          />
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl md:text-2xl text-neutral-300 mb-12"
        >
          <EncryptedText 
            text="Building amazing experiences with modern design"
            className="inline-block"
            revealDelayMs={25}
            encryptedClassName="text-neutral-600"
            revealedClassName="text-neutral-300"
          />
        </motion.p>
        
        <motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5, delay: 0.4 }}
>
  <button className="px-8 py-4 rounded-full bg-white text-black text-sm font-bold relative cursor-pointer hover:-translate-y-0.5 transition duration-200 shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]">
    Get Started
  </button>
</motion.div>
      </div>
    </section>
  );
}