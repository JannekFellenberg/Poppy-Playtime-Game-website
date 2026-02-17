import { motion } from "framer-motion";

export function SiteHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/5">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-2"
        >
          {/* Logo Placeholder - using text as requested */}
          <div className="font-horror text-3xl text-primary tracking-widest text-neon">
            MOB
          </div>
          <div className="font-display font-bold text-white text-xl tracking-[0.2em] mt-1 ml-2">
            ENTERTAINMENT
          </div>
        </motion.div>

        <nav className="hidden md:flex items-center gap-8">
          {["GAMES", "MERCH", "MEDIA", "COMMUNITY"].map((item, i) => (
            <motion.a
              key={item}
              href="#"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-sm font-bold tracking-[0.15em] text-white/70 hover:text-primary transition-colors hover:text-glow-white"
            >
              {item}
            </motion.a>
          ))}
        </nav>

        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-primary text-white font-bold px-6 py-2 rounded-sm text-sm tracking-widest hover:bg-primary/80 transition-colors shadow-[0_0_15px_rgba(225,29,72,0.4)]"
        >
          LOGIN
        </motion.button>
      </div>
    </header>
  );
}
