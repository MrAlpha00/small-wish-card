import { useState, useEffect } from "react";
import { differenceInDays, differenceInHours, differenceInMinutes, differenceInSeconds } from "date-fns";
import { motion } from "framer-motion";

export function LoveCounter() {
  const [now, setNow] = useState(new Date());
  
  // Set a romantic start date (e.g., 2 years ago)
  const startDate = new Date();
  startDate.setFullYear(startDate.getFullYear() - 2);
  startDate.setMonth(startDate.getMonth() - 3);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const days = differenceInDays(now, startDate);
  
  // Calculate remaining parts
  const dateWithoutDays = new Date(startDate.getTime());
  dateWithoutDays.setDate(dateWithoutDays.getDate() + days);
  
  const hours = differenceInHours(now, dateWithoutDays);
  const dateWithoutHours = new Date(dateWithoutDays.getTime());
  dateWithoutHours.setHours(dateWithoutHours.getHours() + hours);
  
  const minutes = differenceInMinutes(now, dateWithoutHours);
  const dateWithoutMinutes = new Date(dateWithoutHours.getTime());
  dateWithoutMinutes.setMinutes(dateWithoutMinutes.getMinutes() + minutes);
  
  const seconds = differenceInSeconds(now, dateWithoutMinutes);

  return (
    <div className="flex flex-col items-center justify-center my-16 z-10 relative">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="glass-panel p-8 md:p-12 rounded-3xl max-w-3xl w-full text-center"
      >
        <h3 className="text-2xl md:text-4xl font-display text-pink-600 mb-8">
          Loving you for...
        </h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {[
            { label: "Days", value: days },
            { label: "Hours", value: hours },
            { label: "Minutes", value: minutes },
            { label: "Seconds", value: seconds },
          ].map((item, idx) => (
            <motion.div 
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-4 rounded-2xl flex flex-col items-center justify-center"
            >
              <span className="text-3xl md:text-5xl font-bold text-pink-500 mb-1">
                {item.value}
              </span>
              <span className="text-sm md:text-base text-pink-800 uppercase tracking-widest font-medium">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
