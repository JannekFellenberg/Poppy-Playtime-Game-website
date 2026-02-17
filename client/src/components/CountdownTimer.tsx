import { useState, useEffect } from "react";
import { differenceInSeconds } from "date-fns";

interface CountdownTimerProps {
  targetDate: string;
}

export function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);

  useEffect(() => {
    const target = new Date(targetDate);

    const calculateTimeLeft = () => {
      const now = new Date();
      const diff = differenceInSeconds(target, now);

      if (diff <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      const days = Math.floor(diff / (3600 * 24));
      const hours = Math.floor((diff % (3600 * 24)) / 3600);
      const minutes = Math.floor((diff % 3600) / 60);
      const seconds = diff % 60;

      return { days, hours, minutes, seconds };
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  if (!timeLeft) return null;

  return (
    <div className="flex flex-col items-center justify-center space-y-4 animate-in fade-in duration-1000">
      <div className="text-primary font-horror text-4xl md:text-5xl tracking-widest drop-shadow-[0_0_15px_rgba(225,29,72,0.8)]">
        RELEASING EARLY 2027
      </div>
      
      <div className="grid grid-cols-4 gap-4 md:gap-8 text-center">
        <TimeUnit value={timeLeft.days} label="DAYS" />
        <TimeUnit value={timeLeft.hours} label="HRS" />
        <TimeUnit value={timeLeft.minutes} label="MINS" />
        <TimeUnit value={timeLeft.seconds} label="SECS" />
      </div>
    </div>
  );
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="text-3xl md:text-4xl font-display font-bold text-white tabular-nums tracking-wider">
        {value.toString().padStart(2, '0')}
      </div>
      <div className="text-xs md:text-sm text-primary/80 font-bold tracking-[0.2em] mt-1">
        {label}
      </div>
    </div>
  );
}
