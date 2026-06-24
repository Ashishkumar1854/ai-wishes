import { useEffect, useMemo, useState } from "react";

const getTimeLeft = (targetDate) => {
  const target = new Date(targetDate).getTime();
  const difference = Math.max(target - Date.now(), 0);

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60)
  };
};

const Countdown = ({ targetDate }) => {
  const fallbackDate = useMemo(() => {
    const date = new Date();
    date.setDate(date.getDate() + 7);
    return date.toISOString();
  }, []);
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(targetDate || fallbackDate));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeLeft(targetDate || fallbackDate));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [fallbackDate, targetDate]);

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-3">
      {Object.entries(timeLeft).map(([label, value]) => (
        <div key={label} className="rounded-2xl border border-white/35 bg-white/16 p-3 text-center backdrop-blur-xl sm:p-4">
          <div className="text-2xl font-black text-white sm:text-4xl">{String(value).padStart(2, "0")}</div>
          <div className="mt-1 text-[0.62rem] font-black uppercase tracking-[0.2em] text-white/62 sm:text-xs">{label}</div>
        </div>
      ))}
    </div>
  );
};

export default Countdown;
