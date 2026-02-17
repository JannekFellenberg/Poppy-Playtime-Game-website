import { motion } from "framer-motion";
import { Chapter } from "@/hooks/use-chapters";
import { CountdownTimer } from "./CountdownTimer";
import { cn } from "@/lib/utils";

interface ChapterCardProps {
  chapter: Chapter;
  index: number;
}

export function ChapterCard({ chapter, index }: ChapterCardProps) {
  const isUnreleased = !chapter.isReleased;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      className="group relative flex flex-col items-center"
    >
      {/* Image Container */}
      <div className="relative w-full aspect-[16/9] overflow-hidden rounded-lg shadow-2xl shadow-black/50 border border-white/5 transition-all duration-500 group-hover:border-primary/50 group-hover:shadow-primary/20">
        
        {/* Background Image */}
        <div 
          className={cn(
            "w-full h-full bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105",
            isUnreleased ? "blur-[2px] scale-105 brightness-50" : ""
          )}
          style={{ backgroundImage: `url(${chapter.imageUrl})` }}
        />

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80" />

        {/* Unreleased Content (Countdown) */}
        {isUnreleased && chapter.releaseDate && (
          <div className="absolute inset-0 flex items-center justify-center z-10 p-4">
            <CountdownTimer targetDate={chapter.releaseDate} />
          </div>
        )}
        
        {/* Hover Effect Overlay (for released chapters) */}
        {!isUnreleased && (
          <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none mix-blend-overlay" />
        )}
      </div>

      {/* Content Below Image */}
      <div className="mt-6 text-center space-y-1 w-full relative z-10">
        <h3 className="text-primary font-horror text-2xl md:text-3xl tracking-wide drop-shadow-lg">
          {chapter.title}
        </h3>
        
        <div className="text-white font-display font-bold text-xl md:text-2xl tracking-[0.1em] uppercase">
          {chapter.subtitle}
        </div>

        {!isUnreleased && (
          <div className="mt-2 inline-block">
             <span className={cn(
               "text-lg md:text-xl font-medium tracking-wide px-4 py-1 rounded-full",
               chapter.price === "Free" 
                 ? "text-green-400 bg-green-400/10 border border-green-400/20" 
                 : "text-white/80 bg-white/5 border border-white/10"
             )}>
               {chapter.price}
             </span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
