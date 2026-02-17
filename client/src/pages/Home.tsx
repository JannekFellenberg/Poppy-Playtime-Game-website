import { useChapters } from "@/hooks/use-chapters";
import { ChapterCard } from "@/components/ChapterCard";
import { SiteHeader } from "@/components/SiteHeader";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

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

      {/* Chapters Grid Section */}
      <section className="relative pt-32 pb-24 px-4 container mx-auto z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-20 max-w-7xl mx-auto">
          {chapters?.map((chapter, index) => (
            <div 
              key={chapter.id} 
              className={!chapter.isReleased ? "md:col-span-2 lg:col-span-3 lg:w-2/3 lg:mx-auto" : ""}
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
