import { motion, AnimatePresence } from "framer-motion"; // AnimatePresence für weiches Verschwinden
import logoImg from "@assets/IMG_7523_1771370535766.png";
import mobLogo from "@assets/IMG_3902_1771409980443.webp";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu, Info, LifeBuoy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export function SiteHeader() {
  const { toast } = useToast();

  // --- CONFIGURATION ---
  const isServerDown = true; 
  const statusText = "⚠️ GAME SERVER DOWN: This will result in a delay in the release of chapter 5.";
  // ---------------------

  const handleSupport = () => {
    toast({
      title: "Support Information",
      description: "Please contact us at projectplaytimeconnect@gmail.com",
    });
  };

  const handleAbout = () => {
    toast({
      title: "About Us",
      description: "Mob Entertainment is a multimedia company creating unconventional stories. Creators of Poppy Playtime.",
    });
  };

  return (
    <>
      <AnimatePresence>
        {isServerDown && (
          <motion.div
            // Animation beim Erscheinen/Verschwinden
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="fixed top-0 left-0 right-0 z-[100]"
          >
            {/* Der Balken mit Farbverlauf und Glow-Effekt */}
            <div className="bg-gradient-to-r from-red-900 via-red-600 to-red-900 border-b border-white/20 shadow-[0_0_15px_rgba(220,38,38,0.5)]">
              <motion.div 
                // Dezentes Pulsieren des Textes
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="py-1.5 text-center text-[10px] md:text-xs font-black text-white uppercase tracking-[0.3em] flex items-center justify-center gap-4"
              >
                <span className="w-2 h-2 bg-white rounded-full animate-ping" />
                {statusText}
                <span className="w-2 h-2 bg-white rounded-full animate-ping" />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <header 
        className={`fixed left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/5 transition-all duration-500 ease-in-out`}
        style={{ top: isServerDown ? "28px" : "0px" }} // Sanftes Verschieben des Headers
      >
        <div className="container mx-auto px-4 h-24 flex items-center justify-between py-2">
          <div className="w-10">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="hover-elevate">
                  <Menu className="h-6 w-6 text-white" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56 bg-black/95 border-white/10 text-white backdrop-blur-xl">
                <DropdownMenuItem onClick={handleSupport} className="cursor-pointer hover:bg-white/10 focus:bg-white/10 transition-colors">
                  <LifeBuoy className="mr-2 h-4 w-4" />
                  <span>Support</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleAbout} className="cursor-pointer hover:bg-white/10 focus:bg-white/10 transition-colors">
                  <Info className="mr-2 h-4 w-4" />
                  <span>About Us</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center flex-1"
          >
            <img 
              src={logoImg} 
              alt="Poppy Playtime" 
              className="h-16 md:h-20 object-contain drop-shadow-[0_0_15px_rgba(225,29,72,0.5)]"
            />
          </motion.div>

          <div className="w-10 flex justify-end">
            <img 
              src={mobLogo} 
              alt="Mob Entertainment" 
              className="h-8 object-contain opacity-50 hover:opacity-100 transition-opacity duration-300"
            />
          </div>
        </div>
      </header>
    </>
  );
}