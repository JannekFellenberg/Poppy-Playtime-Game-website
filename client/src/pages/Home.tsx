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
      <section className="relative pt-40 pb-24 px-4 container mx-auto z-10">
        <div className="flex flex-col gap-20 max-w-7xl mx-auto">
          {/* Unreleased Section */}
          <div className="space-y-12">
            {chapters?.filter(c => !c.isReleased).map((chapter, index) => (
              <div key={chapter.id} className="lg:w-2/3 lg:mx-auto">
                <ChapterCard chapter={chapter} index={index} />
              </div>
            ))}
          </div>

          {/* Special Separator */}
          {chapters?.some(c => !c.isReleased) && chapters?.some(c => c.isReleased) && (
            <div className="space-y-20">
              <motion.div 
                initial={{ opacity: 0, scaleX: 0 }}
                whileInView={{ opacity: 1, scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="relative h-px w-full bg-gradient-to-r from-transparent via-primary to-transparent my-8"
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-background px-4 text-primary font-display font-bold text-sm tracking-[0.3em] uppercase whitespace-nowrap">
                  Released Chapters
                </div>
              </motion.div>
            </div>
          )}

          {/* Released Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-20">
            {chapters?.filter(c => c.isReleased).map((chapter, index) => (
              <div key={chapter.id}>
                <ChapterCard chapter={chapter} index={index} />
              </div>
            ))}
          </div>

          {/* Credits Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 pt-16 border-t border-white/5"
          >
            <div className="bg-black/40 backdrop-blur-sm p-8 rounded-lg border border-white/5 max-w-2xl mx-auto">
              <h2 className="text-primary font-horror text-4xl text-center mb-8 tracking-widest">
                OUR TEAM
              </h2>
              <div className="space-y-6 font-display">

                {/* OWNER */}
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <span className="text-white/60 uppercase tracking-widest text-xs sm:text-sm">Owner</span>
                  <div className="flex items-center gap-2">
                    <span className="text-white text-lg sm:text-xl font-bold tracking-wider">Mob Entertainment</span>
                    <div className="bg-blue-500 rounded-full p-0.5" title="Verified">
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* CO-OWNER - MIT VERIFIED USER BADGE */}
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <span className="text-white/60 uppercase tracking-widest text-xs sm:text-sm">Co-Owner</span>
                  <div className="flex items-center gap-3">
                    <span className="text-white text-lg sm:text-xl font-bold tracking-wider">Jannek Fellenberg</span>
                    <div className="flex items-center gap-1.5 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded-full" title="Verified User">
                      <span className="text-[10px] text-blue-400 font-bold uppercase tracking-tighter">Verified User</span>
                      <div className="bg-blue-500 rounded-full p-0.5">
                        <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="4">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* LEAD DEVELOPER */}
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <span className="text-white/60 uppercase tracking-widest text-xs sm:text-sm">Lead Developer</span>
                  <span className="text-white text-lg sm:text-xl font-bold tracking-wider">Jannek Fellenberg, Bingu</span>
                </div>

                {/* DESIGNER */}
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <span className="text-white/60 uppercase tracking-widest text-xs sm:text-sm">Designer</span>
                  <span className="text-white text-lg sm:text-xl font-bold tracking-wider">Jannek Fellenberg, Bingu</span>
                </div>

                {/* GAME TESTER */}
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <span className="text-white/60 uppercase tracking-widest text-xs sm:text-sm">Game Tester</span>
                  <span className="text-white text-lg sm:text-xl font-bold tracking-wider">Abtin Jabar Kasim</span>
                </div>

                {/* COMMUNITY MANAGER */}
                <div className="flex items-center justify-between">
                  <span className="text-white/60 uppercase tracking-widest text-xs sm:text-sm">Community Manager</span>
                  <span className="text-white text-lg sm:text-xl font-bold tracking-wider">Jannek Fellenberg</span>
                </div>

              </div>
            </div>
          </motion.div>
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
            &copy; {new Date().getFullYear()} Mob Entertainment, Inc. All rights reserved. For any complaints, please contact us under projectplaytimeconnect@gmail.com.
          </p>
        </div>
      </footer>
    </div>
  );
}