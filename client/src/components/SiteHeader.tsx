import { motion, AnimatePresence } from "framer-motion";
import logoImg from "@assets/IMG_7523_1771370535766.png";
import mobLogo from "@assets/IMG_3902_1771409980443.webp";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu, Info, LifeBuoy, UserPlus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export function SiteHeader() {
  const { toast } = useToast();
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [applyType, setApplyType] = useState<"tester" | "dev" | null>(null);

  const isServerDown = true;
  const statusText = "⚠️ GAME SERVER DOWN: This will result in a delay in the release of chapter 5.";
  const FORM_ENDPOINT = "https://formspree.io/f/xvzbboog"; 

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        toast({
          title: "Application Sent!",
          description: "Ty for applying, we will respond throughout the email system.",
        });
        setIsJoinModalOpen(false);
        setApplyType(null);
        form.reset();
      } else {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Something went wrong. Please try again later.",
        });
      }
    } catch (error) {
      console.error("Submission error:", error);
    }
  }

  return (
    <>
      <AnimatePresence>
        {isServerDown && (
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            className="fixed top-0 left-0 right-0 z-[100]"
          >
            <div className="bg-gradient-to-r from-red-900 via-red-600 to-red-900 border-b border-white/20 shadow-[0_0_15px_rgba(220,38,38,0.5)]">
              <div className="py-1.5 text-center text-[10px] md:text-xs font-black text-white uppercase tracking-[0.3em] flex items-center justify-center gap-4">
                <span className="w-2 h-2 bg-white rounded-full animate-ping" />
                {statusText}
                <span className="w-2 h-2 bg-white rounded-full animate-ping" />
              </div>
            </div>
          </motion.div>
        )}

        {isJoinModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-zinc-950 border border-white/10 w-full max-w-2xl rounded-2xl p-8 relative shadow-[0_0_50px_rgba(225,29,72,0.1)]"
            >
              <button
                onClick={() => { setIsJoinModalOpen(false); setApplyType(null); }}
                className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
              >
                <X className="w-8 h-8" />
              </button>

              {!applyType ? (
                <div className="text-center space-y-8 py-10">
                  <h2 className="text-4xl font-horror text-primary tracking-widest uppercase">Join the Entity</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Button 
                      onClick={() => setApplyType("tester")} 
                      className="h-32 text-xl font-bold bg-white/5 hover:bg-primary/20 hover:border-primary border border-white/10 transition-all uppercase"
                    >
                      Apply for Game Tester
                    </Button>
                    <Button 
                      onClick={() => setApplyType("dev")} 
                      className="h-32 text-xl font-bold bg-white/5 hover:bg-primary/20 hover:border-primary border border-white/10 transition-all uppercase"
                    >
                      Apply for Dev Team
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h2 className="text-2xl font-horror text-primary mb-2 uppercase tracking-widest text-center">
                    Target: {applyType === "tester" ? "Game Tester" : "Dev Team"}
                  </h2>

                  <input type="hidden" name="Role_Selected" value={applyType} />

                  {/* Row 1: Names */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input name="First_Name" placeholder="First Name" required className="bg-white/5 border border-white/10 p-3 rounded text-white outline-none focus:border-primary h-[50px]" />
                    <input name="Last_Name" placeholder="Last Name" required className="bg-white/5 border border-white/10 p-3 rounded text-white outline-none focus:border-primary h-[50px]" />
                  </div>

                  {/* Row 2: Email & Discord (Fixed Height) */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-8">
                    <div className="flex flex-col">
                      <input name="Email" type="email" placeholder="Email Address" required className="bg-white/5 border border-white/10 p-3 rounded text-white outline-none focus:border-primary h-[50px]" />
                    </div>

                    <div className="flex flex-col relative">
                      <input 
                        name="Discord" 
                        placeholder="Discord Username" 
                        className="bg-white/5 border border-white/10 p-3 rounded text-white outline-none focus:border-primary h-[50px]" 
                      />
                      <span className="absolute -bottom-5 left-1 text-[9px] text-white/30 whitespace-nowrap">
                        (Optional, but recommended in case we lose connection to your email)
                      </span>
                    </div>
                  </div>

                  {/* Row 3: Motivation */}
                  <textarea 
                    name="Motivation" 
                    placeholder="Why should we choose you? Tell us about your motivation..." 
                    required 
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 p-3 rounded text-white resize-none outline-none focus:border-primary transition-all mt-2"
                  />

                  <Button type="submit" className="w-full bg-primary hover:bg-primary/80 text-white font-bold py-6 text-lg shadow-[0_0_20px_rgba(225,29,72,0.3)]">
                    EXECUTE APPLICATION
                  </Button>
                  <button type="button" onClick={() => setApplyType(null)} className="w-full text-white/40 text-sm hover:underline mt-2">Back to Selection</button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <header
        className="fixed left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/5 transition-all duration-500"
        style={{ top: isServerDown ? "28px" : "0px" }}
      >
        <div className="container mx-auto px-4 h-24 flex items-center justify-between py-2">
          <div className="w-10">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="hover:bg-white/5">
                  <Menu className="h-6 w-6 text-white" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56 bg-black/95 border-white/10 text-white backdrop-blur-xl">
                <DropdownMenuItem onClick={() => toast({ title: "Support", description: "projectplaytimeconnect@gmail.com" })} className="cursor-pointer hover:bg-white/10">
                  <LifeBuoy className="mr-2 h-4 w-4" />
                  <span>Support</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => toast({ title: "About Us", description: "Mob Entertainment: Creators of Poppy Playtime." })} className="cursor-pointer hover:bg-white/10">
                  <Info className="mr-2 h-4 w-4" />
                  <span>About Us</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setIsJoinModalOpen(true)} className="cursor-pointer bg-primary/20 hover:bg-primary/40 text-white font-bold transition-all">
                  <UserPlus className="mr-2 h-4 w-4" />
                  <span>Join Us</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center flex-1">
            <img src={logoImg} alt="Poppy Playtime" className="h-16 md:h-20 object-contain drop-shadow-[0_0_15px_rgba(225,29,72,0.5)]" />
          </motion.div>

          <div className="w-10 flex justify-end">
            <img src={mobLogo} alt="Mob Entertainment" className="h-8 object-contain opacity-50 hover:opacity-100 transition-opacity" />
          </div>
        </div>
      </header>
    </>
  );
}