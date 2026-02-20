import { motion, AnimatePresence } from "framer-motion";
import logoImg from "@assets/IMG_7523_1771370535766.png";
import mobLogo from "@assets/IMG_3902_1771409980443.webp";
import huggyImg from "@assets/huggy_aplikation-Photoroom_1771593777088.png";
import { useState, useEffect } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu, Info, LifeBuoy, UserPlus, X, LogIn, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export function SiteHeader() {
  const { toast } = useToast();
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [applyType, setApplyType] = useState<"tester" | "dev" | null>(null);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register" | "verify">("login");
  const [pendingEmail, setPendingEmail] = useState("");

  useEffect(() => {
    if (localStorage.getItem("user_session") === "true") setIsLoggedIn(true);
  }, []);

  const isServerDown = true;
  const statusText = "⚠️ Mobile bug: The GUI is currently broken on mobile. Fix in progress..";
  const FORM_ENDPOINT = "https://formspree.io/f/xvzbboog"; 

  const SECRET_KEY = "MOB"; 

  const generateMasterCode = (email: string) => {
    const namePart = email.split('@')[0].toLowerCase(); 
    let base = namePart.length < 7 ? (namePart + "1234567").substring(0, 7) : namePart.substring(0, 3) + namePart.substring(namePart.length - 4);
    let scrambled = "";
    for (let i = 0; i < base.length; i++) {
      scrambled += base.charCodeAt(i) % 2 === 0 ? base[i].toUpperCase() : base[i].toLowerCase();
    }
    return scrambled + SECRET_KEY.toUpperCase();
  };

  const handleAuthSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if (authMode === "register") {
      setPendingEmail(email);
      const generatedCode = generateMasterCode(email);

      try {
        await fetch(FORM_ENDPOINT, {
          method: "POST",
          body: JSON.stringify({ 
            subject: "🔐 NEW REGISTRATION", 
            email: email, 
            message: `New User wants to register. Verification Code: ${generatedCode}` 
          }),
          headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' }
        });
        localStorage.setItem(`user_${email}`, JSON.stringify({ email, password }));
        setAuthMode("verify");
      } catch (error) {
        toast({ variant: "destructive", title: "Connection Error" });
      }
    } else {
      const storedUser = localStorage.getItem(`user_${email}`);
      if (storedUser) {
        const userData = JSON.parse(storedUser);
        if (userData.password === password) {
          setIsLoggedIn(true);
          localStorage.setItem("user_session", "true");
          setIsAuthModalOpen(false);
          toast({ title: "Login successful!" });
        } else { toast({ variant: "destructive", title: "Wrong password" }); }
      } else { toast({ variant: "destructive", title: "Account not found" }); }
    }
  };

  const handleApplySubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const lastApply = localStorage.getItem("last_apply_date");
    const now = Date.now();

    if (lastApply && now - parseInt(lastApply) < 7 * 24 * 60 * 60 * 1000) {
      toast({ variant: "destructive", title: "Wait a week!", description: "You can only apply once per week." });
      return;
    }

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;

    const data = {
      _subject: `NEW APPLICATION: ${applyType?.toUpperCase()}`,
      applicationType: applyType,
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      email: email,
      _replyto: email, 
      discord: formData.get("discord") || "Not provided",
      message: formData.get("experience"), 
    };

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: JSON.stringify(data),
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' }
      });

      if (response.ok) {
        localStorage.setItem("last_apply_date", now.toString());
        toast({ title: "Application Sent!" });
        setIsJoinModalOpen(false);
        setApplyType(null);
      } else {
        toast({ variant: "destructive", title: "Failed to send", description: "Please check your internet or try again later." });
      }
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Something went wrong." });
    }
  };

  return (
    <>
      <AnimatePresence>
        {isServerDown && (
          <motion.div initial={{ y: -50 }} animate={{ y: 0 }} className="fixed top-0 left-0 right-0 z-[100]">
            <div className="bg-gradient-to-r from-red-900 via-red-600 to-red-900 border-b border-white/20 py-1.5 text-center text-[10px] md:text-xs font-black text-white uppercase tracking-[0.3em] flex items-center justify-center gap-4">
              <span className="w-2 h-2 bg-white rounded-full animate-ping" /> {statusText} <span className="w-2 h-2 bg-white rounded-full animate-ping" />
            </div>
          </motion.div>
        )}

        {isAuthModalOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-[300] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4">
            <div className="bg-zinc-950 border border-white/10 w-full max-w-md rounded-2xl p-8 relative shadow-2xl">
              <button onClick={() => setIsAuthModalOpen(false)} className="absolute top-4 right-4 text-white/50"><X /></button>
              <h2 className="text-2xl font-horror text-primary mb-6 uppercase text-center tracking-widest">{authMode}</h2>
              {authMode === "verify" ? (
                <form onSubmit={(e) => {
                  e.preventDefault();
                  const val = (e.currentTarget.elements.namedItem("vcode") as HTMLInputElement).value;
                  if (val.trim() === generateMasterCode(pendingEmail)) {
                    setIsLoggedIn(true);
                    localStorage.setItem("user_session", "true");
                    setIsAuthModalOpen(false);
                    toast({ title: "Verified!" });
                  } else { toast({ variant: "destructive", title: "Wrong Code" }); }
                }} className="space-y-6 text-center">
                  <p className="text-white/80 text-[10px] uppercase">Enter key sent to your email...</p>
                  <input name="vcode" placeholder="ENTER KEY" required className="w-full bg-white/5 border border-white/10 p-4 rounded text-white text-center font-mono" />
                  <Button type="submit" className="w-full bg-primary font-bold py-6 uppercase">Verify Access</Button>
                </form>
              ) : (
                <form onSubmit={handleAuthSubmit} className="space-y-4">
                  <input name="email" type="email" placeholder="Email" required className="w-full bg-white/5 border border-white/10 p-3 rounded text-white" />
                  <input name="password" type="password" placeholder="Password" required className="w-full bg-white/5 border border-white/10 p-3 rounded text-white" />
                  <Button type="submit" className="w-full bg-primary font-bold uppercase py-6">{authMode}</Button>
                  <button type="button" onClick={() => setAuthMode(authMode === "login" ? "register" : "login")} className="w-full text-xs text-white/40 hover:underline">{authMode === "login" ? "Register" : "Login"}</button>
                </form>
              )}
            </div>
          </motion.div>
        )}

        {isJoinModalOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4">
            <div className="bg-zinc-950 border border-white/10 w-full max-w-3xl rounded-2xl p-8 relative overflow-hidden shadow-2xl">

              {/* HUGGY BILD - VERBESSERTES TIMING UND POSITION */}
              <motion.img 
                key={applyType ? "apply" : isLoggedIn ? "selection" : "denied"}
                initial={{ y: 250, x: 50, opacity: 0 }} 
                animate={{ y: 0, x: 0, opacity: 1 }}
                transition={{ 
                  type: "spring", 
                  damping: 20, 
                  stiffness: 100, 
                  duration: 0.4 // Viel schnellere Reaktion
                }}
                src={huggyImg} 
                alt="Huggy" 
                className={`absolute pointer-events-none z-0 object-contain
                  ${!isLoggedIn 
                    ? "bottom-[-10px] right-[-10px] w-48 md:w-64" 
                    : "bottom-[-30px] right-[-20px] w-72 md:w-[450px] opacity-100" // Er rückt näher ans Formular
                  }`} 
              />

              <button onClick={() => { setIsJoinModalOpen(false); setApplyType(null); }} className="absolute top-4 right-4 text-white/50 z-20 hover:text-white transition-colors"><X className="w-8 h-8" /></button>

              <div className="relative z-10">
                {!isLoggedIn ? (
                  <div className="text-center py-10 space-y-6">
                    <h2 className="text-3xl font-horror text-primary uppercase text-center tracking-tighter">Access Denied</h2>
                    <p className="text-white/70 text-center">You must be loged in to join the team.</p>
                    <div className="flex justify-center"><Button onClick={() => { setIsJoinModalOpen(false); setIsAuthModalOpen(true); }} className="bg-primary px-8 py-6 font-bold">LOG IN</Button></div>
                  </div>
                ) : !applyType ? (
                  <div className="text-center space-y-8 py-10">
                    <h2 className="text-4xl font-horror text-primary tracking-widest uppercase">Join the Team</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-xl mx-auto md:mx-0 md:pr-24">
                      <Button onClick={() => setApplyType("tester")} className="h-32 text-xl bg-white/5 hover:bg-primary/20 border border-white/10 backdrop-blur-sm shadow-lg">GAME TESTER</Button>
                      <Button onClick={() => setApplyType("dev")} className="h-32 text-xl bg-white/5 hover:bg-primary/20 border border-white/10 backdrop-blur-sm shadow-lg">DEV TEAM</Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleApplySubmit} className="space-y-4 max-w-lg md:pr-16">
                    <h2 className="text-2xl font-horror text-primary uppercase mb-4 tracking-wider text-left">Application: {applyType}</h2>
                    <div className="grid grid-cols-2 gap-4">
                      <input name="firstName" placeholder="First Name" required className="bg-white/5 border border-white/10 p-3 rounded text-white w-full" />
                      <input name="lastName" placeholder="Last Name" required className="bg-white/5 border border-white/10 p-3 rounded text-white w-full" />
                    </div>
                    <input name="email" type="email" placeholder="Email Address" required className="w-full bg-white/5 border border-white/10 p-3 rounded text-white" />
                    <input name="discord" placeholder="Discord Username (Optional)" className="w-full bg-white/5 border border-white/10 p-3 rounded text-white" />
                    <textarea name="experience" placeholder="Experience / Portfolio" required className="w-full bg-white/5 border border-white/10 p-3 rounded text-white h-32" />
                    <div className="flex gap-4">
                      <Button type="button" onClick={() => setApplyType(null)} variant="ghost" className="flex-1">Back</Button>
                      <Button type="submit" className="flex-1 bg-primary font-bold">SEND APPLICATION</Button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="fixed left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/5 h-24 flex items-center justify-between px-4" style={{ top: isServerDown ? "28px" : "0px" }}>
        <DropdownMenu>
          <DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><Menu className="text-white" /></Button></DropdownMenuTrigger>
          <DropdownMenuContent className="w-56 bg-black border-white/10 text-white">
            <DropdownMenuItem onClick={() => toast({ title: "Support", description: "projectplaytimeconnect@gmail.com" })}><LifeBuoy className="mr-2 h-4 w-4" />Support</DropdownMenuItem>
            <DropdownMenuItem onClick={() => toast({ title: "About Us", description: "We are Mob Entertainment..." })}><Info className="mr-2 h-4 w-4" />About Us</DropdownMenuItem>
            {!isLoggedIn ? (
              <DropdownMenuItem onClick={() => { setAuthMode("login"); setIsAuthModalOpen(true); }} className="text-primary border-t border-white/5"><LogIn className="mr-2 h-4 w-4" />Log In</DropdownMenuItem>
            ) : (
              <DropdownMenuItem onClick={() => { setIsLoggedIn(false); localStorage.removeItem("user_session"); }} className="text-red-500 border-t border-white/5"><LogOut className="mr-2 h-4 w-4" />Log Out</DropdownMenuItem>
            )}
            <DropdownMenuItem onClick={() => setIsJoinModalOpen(true)} className="bg-primary/20 font-bold"><UserPlus className="mr-2 h-4 w-4" />Join Us</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <img src={logoImg} alt="Logo" className="h-16 md:h-20" />
        <img src={mobLogo} alt="Mob" className="h-8 opacity-50" />
      </header>
    </>
  );
}