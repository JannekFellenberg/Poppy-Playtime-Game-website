import { useChapters } from "@/hooks/use-chapters";
import { ChapterCard } from "@/components/ChapterCard";
import { SiteHeader } from "@/components/SiteHeader";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, ChevronDown } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const { data: chapters, isLoading } = useChapters();
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
      </div>
    );
  }

  const faqs = [
    {
      id: "login",
      question: "Why do need to be loged in before u can write an Application?",
      answer: "To protect our team and the project from spam and invalid entries, we require a verified account. This ensures that every applicant is a real person and allows us to maintain a secure communication channel for the recruitment process."
    },
    {
      id: "tester",
      question: "Why do i dont get an game tester?",
      answer: "We receive many applications daily. We can not accept that much people so be aware that there is a low change that u will be chosen. We look for specific experience and hardware setups to ensure the best testing results."
    },
    {
      id: "waiting",
      question: "How long does it take to hear back from the team?",
      answer: "Our team reviews applications in waves. If your profile matches what we are looking for, we will contact you via the Email or Discord handle provided. Please do not send multiple applications, as the 7-day cooldown is strictly enforced."
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-white">
      <SiteHeader />

      <section className="relative pt-40 pb-24 px-4 container mx-auto z-10">
        <div className="flex flex-col gap-20 max-w-7xl mx-auto">

          {/* UPCOMING CHAPTERS */}
          <div className="space-y-12">
            {chapters?.filter(c => !c.isReleased).map((chapter, index) => (
              <div key={chapter.id} className="lg:w-2/3 lg:mx-auto">
                <ChapterCard chapter={chapter} index={index} />
              </div>
            ))}
          </div>

          {/* RELEASED DIVIDER */}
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

          {/* RELEASED CHAPTERS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-20">
            {chapters?.filter(c => c.isReleased).map((chapter, index) => (
              <div key={chapter.id}>
                <ChapterCard chapter={chapter} index={index} />
              </div>
            ))}
          </div>

          {/* OUR TEAM SECTION */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            className="mt-20 pt-16 border-t border-white/5"
          >
            <div className="bg-black/40 backdrop-blur-sm p-8 rounded-lg border border-white/5 max-w-2xl mx-auto">
              <h2 className="text-primary font-horror text-4xl text-center mb-8 tracking-widest uppercase">Our Team</h2>
              <div className="space-y-6 font-display">
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <span className="text-white/60 uppercase tracking-widest text-xs">Owner</span>
                  <div className="flex items-center gap-2">
                    <span className="text-white text-lg font-bold">Mob Entertainment</span>
                    <div className="bg-blue-500 rounded-full p-0.5">
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <span className="text-white/60 uppercase tracking-widest text-xs">Co-Owner</span>
                  <div className="flex items-center gap-3">
                    <span className="text-white text-lg font-bold">Jannek Fellenberg</span>
                    <div className="flex items-center gap-1.5 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded-full">
                      <span className="text-[10px] text-blue-400 font-bold uppercase">Verified User</span>
                      <div className="bg-blue-500 rounded-full p-0.5">
                        <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="4">
                          <path d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <span className="text-white/60 uppercase tracking-widest text-xs">Lead Developer</span>
                  <span className="text-white text-lg font-bold">Jannek Fellenberg, Bingu</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <span className="text-white/60 uppercase tracking-widest text-xs">Designer</span>
                  <span className="text-white text-lg font-bold">Jannek Fellenberg, Bingu</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <span className="text-white/60 uppercase tracking-widest text-xs">Game Tester</span>
                  <span className="text-white text-lg font-bold">Abtin Jabar Kasim</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/60 uppercase tracking-widest text-xs">Community Manager</span>
                  <span className="text-white text-lg font-bold">Jannek Fellenberg</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* HELP AND QUESTIONS SECTION */}
          <section id="faq-section" className="mt-20 pt-16 relative">
            <h2 className="text-primary font-horror text-4xl text-center mb-10 tracking-widest uppercase">Help and Questions</h2>

            <div className="max-w-2xl mx-auto space-y-4 relative">
              {faqs.map((faq) => (
                <div key={faq.id} className="border border-white/10 rounded-xl overflow-hidden bg-black/40 backdrop-blur-md relative z-10">
                  <button 
                    onClick={() => setOpenFaqId(openFaqId === faq.id ? null : faq.id)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-all"
                  >
                    <span className="text-white font-bold text-sm uppercase tracking-wider">{faq.question}</span>
                    <ChevronDown className={`text-primary transition-transform duration-300 ${openFaqId === faq.id ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {openFaqId === faq.id && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }} 
                        animate={{ height: 'auto', opacity: 1 }} 
                        exit={{ height: 0, opacity: 0 }} 
                        transition={{ duration: 0.3 }} 
                        className="overflow-hidden"
                      >
                        <div className="p-8 border-t border-white/5 bg-white/5 space-y-4">
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-2">
                              <span className="text-white font-bold text-base tracking-wider">Mob Entertainment</span>
                              <div className="bg-blue-500 rounded-full p-0.5">
                                <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="4">
                                  <path d="M5 13l4 4L19 7" />
                                </svg>
                              </div>
                            </div>
                            <span className="text-primary/60 text-[10px] uppercase font-bold tracking-tighter">Official Response</span>
                          </div>
                          <p className="text-white/70 text-sm leading-relaxed font-display">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}

              {/* KISSY - DIREKTE EINBINDUNG */}
              <motion.img 
                src="/attached_assets/Kissy.png" 
                alt="Kissy"
                initial={{ x: 30, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", damping: 20, stiffness: 100 }}
                className="absolute -right-16 -bottom-16 w-48 md:w-64 pointer-events-none z-20"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
          </section>

        </div>
      </section>

      <footer className="border-t border-white/10 bg-black py-16 mt-20">
        <div className="container mx-auto px-4 text-center">
          <div className="font-horror text-4xl text-white/20 mb-8 hover:text-primary/50 transition-colors cursor-default">MOB ENTERTAINMENT</div>
          <div className="flex justify-center gap-8 mb-8 text-white/40 text-sm font-display tracking-widest">
            <a href="#" className="hover:text-primary transition-colors">PRIVACY POLICY</a>
            <a href="#" className="hover:text-primary transition-colors">TERMS OF SERVICE</a>
            <a href="#" className="hover:text-primary transition-colors">SUPPORT</a>
          </div>
          <p className="text-white/20 text-xs font-mono">&copy; {new Date().getFullYear()} Mob Entertainment, Inc. All rights reserved. For any complaints, please contact us under projectplaytimeconnect@gmail.com.</p>
        </div>
      </footer>
    </div>
  );
}