import { motion } from "framer-motion";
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

  const handleSupport = () => {
    toast({
      title: "Support Information",
      description: "Please contact us for legal inquiries or in-game issues at projectplaytimeconnect@gmail.com",
    });
  };

  const handleAbout = () => {
    toast({
      title: "About Us",
      description: "Mob Entertainment is a multimedia company dedicated to creating unconventional stories and characters that stick with you forever. Creators of Poppy Playtime. We want to offer you an immersive gaming experience and create a special world for you.",
    });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/5">
      <div className="container mx-auto px-4 h-24 flex items-center justify-between py-2">
        <div className="w-10">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="hover-elevate">
                <Menu className="h-6 w-6 text-white" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56 bg-black/90 border-white/10 text-white">
              <DropdownMenuItem onClick={handleSupport} className="cursor-pointer hover:bg-white/10 focus:bg-white/10">
                <LifeBuoy className="mr-2 h-4 w-4" />
                <span>Support</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleAbout} className="cursor-pointer hover:bg-white/10 focus:bg-white/10">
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
            className="h-8 object-contain opacity-50 hover:opacity-100 transition-opacity"
          />
        </div>
      </div>
    </header>
  );
}
