import { motion } from "framer-motion";
import logoImg from "@assets/IMG_7523_1771370535766.png";

export function SiteHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/5">
      <div className="container mx-auto px-4 h-24 flex flex-col items-center justify-center py-2">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          <img 
            src={logoImg} 
            alt="Poppy Playtime" 
            className="h-16 md:h-20 object-contain drop-shadow-[0_0_15px_rgba(225,29,72,0.5)]"
          />
        </motion.div>
      </div>
    </header>
  );
}
