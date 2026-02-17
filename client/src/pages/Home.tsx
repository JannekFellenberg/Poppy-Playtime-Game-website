import { useChapters } from "@/hooks/use-chapters";
import { ChapterCard } from "@/components/ChapterCard";
import { SiteHeader } from "@/components/SiteHeader";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

// Static Hero background simulation
// In a real app this would be a high-res asset
import heroBg from "@assets/IMG_7522_1771369717942.png";

export default function Home() {
  const { data: chapters, isLoading } = useChapters();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-white">
      <SiteHeader />

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Background Image with Parallax-like fixed position */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
          style={{ backgroundImage: `url(${heroBg})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-background" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="font-horror text-6xl md:text-8xl lg:text-9xl text-primary text-neon tracking-wider mb-4"
          >
            POPPY PLAYTIME
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-white/90 font-display text-xl md:text-3xl tracking-[0.2em] font-light max-w-2xl mx-auto"
          >
            THE FACTORY IS WAITING FOR YOU
          </motion.p>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 text-sm tracking-[0.3em] font-display"
        >
          SCROLL TO SURVIVE
        </motion.div>
      </section>

      {/* Chapters Grid Section */}
      <section className="relative py-24 px-4 container mx-auto z-10">
        <div className="mb-20 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-display text-white tracking-[0.1em] border-b-2 border-primary/50 inline-block pb-2"
          >
            SELECT CHAPTER
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-20 max-w-7xl mx-auto">
          {chapters?.map((chapter, index) => (
            <div 
              key={chapter.id} 
              className={chapter.id === 5 ? "md:col-span-2 lg:col-span-3 lg:w-2/3 lg:mx-auto mt-12" : ""}
            >
              <ChapterCard chapter={chapter} index={index} />
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black py-16 mt-20">
        <div className="container mx-auto px-4 text-center">
          <div className="font-horror text-4xl text-white/20 mb-8 hover:text-primary/50 transition-colors cursor-default">
            MOB ENTERTAINMENT
          </div>
          <div className="flex justify-center gap-8 mb-8 text-white/40 text-sm font-display tracking-widest">
            <a href="#" className="hover:text-primary transition-colors">PRIVACY POLICY</a>
            <a href="#" className="hover:text-primary transition-colors">TERMS OF SERVICE</a>
            <a href="#" className="hover:text-primary transition-colors">SUPPORT</a>
          </div>
          <p className="text-white/20 text-xs font-mono">
            &copy; {new Date().getFullYear()} Mob Entertainment, Inc. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
